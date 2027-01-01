import { randomBytes } from "crypto";
import { NextRequest, NextResponse } from "next/server";
import { contactPayloadSchema } from "@/lib/security";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { encryptText, isEncryptionConfigured } from "@/lib/crypto";
import { getAdminDb, isAdminConfigured } from "@/lib/firebaseAdmin";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
import {
  formatOrderTelegramMessage,
  isTelegramConfigured,
  sendTelegramMessage,
} from "@/lib/telegram";

// Public order & inquiry endpoint:
// 1. Rate limited per IP + honeypot bot trap.
// 2. Strictly validated with Zod (supports interactive /book multi-step orders).
// 3. Generates a unique order code (CA-XXXXXX).
// 4. Encrypts ALL private customer fields with AES-256-GCM into Firestore `inquiries`.
// 5. Optionally forwards summary to GETFORM_ENDPOINT webhook.

function makeOrderCode(): string {
  return `CA-${randomBytes(3).toString("hex").toUpperCase()}`;
}

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const rate = checkRateLimit(`contact:${ip}`, 8, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many submissions. Please wait a few minutes and try again." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
      );
    }

    const rawBody = await req.json().catch(() => null);
    const parsed = contactPayloadSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Please check your answers." },
        { status: 400 }
      );
    }

    const {
      name,
      email,
      phone,
      brandName,
      service,
      goal,
      timeline,
      budget,
      extras,
      message,
      website,
    } = parsed.data;

    // Silent success for honeypot bots.
    if (website.trim().length > 0) {
      return NextResponse.json({ ok: true, orderCode: "CA-000000" });
    }

    const orderCode = makeOrderCode();
    let storedEncrypted = false;
    let forwardedTelegram = false;
    let forwardedWebhook = false;

    if (isAdminConfigured() && isEncryptionConfigured()) {
      try {
        const db = await getAdminDb();
        await db.collection("inquiries").add({
          orderCode,
          name: encryptText(name),
          email: encryptText(email),
          phone: encryptText(phone || ""),
          brandName: encryptText(brandName || ""),
          service: encryptText(service),
          goal: encryptText(goal),
          timeline: encryptText(timeline),
          budget: encryptText(budget),
          extras: encryptText(JSON.stringify(extras)),
          message: encryptText(message),
          status: "new",
          encrypted: true,
          read: false,
          createdAt: Date.now(),
        });
        storedEncrypted = true;
      } catch (err) {
        console.error("Failed to store encrypted order:", err);
      }
    }

    if (isTelegramConfigured()) {
      const tgResult = await sendTelegramMessage(
        formatOrderTelegramMessage({
          orderCode,
          name,
          email,
          phone,
          brandName,
          service,
          goal,
          timeline,
          budget,
          extras,
          message,
          encrypted: storedEncrypted,
        })
      );
      forwardedTelegram = tgResult.ok;
    }

    const getformEndpoint = process.env.GETFORM_ENDPOINT?.trim() || "https://getform.io/f/bpjpkmzb";
    if (getformEndpoint && getformEndpoint.startsWith("https://")) {
      try {
        const formData = new FormData();
        formData.append("orderCode", orderCode);
        formData.append("name", name);
        formData.append("email", email);
        if (phone) formData.append("phone", phone);
        if (brandName) formData.append("brandName", brandName);
        formData.append("service", service);
        formData.append("goal", goal);
        formData.append("timeline", timeline);
        formData.append("budget", budget);
        formData.append("extras", extras.join(", ") || "None");
        formData.append("message", message);
        const res = await fetch(getformEndpoint, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" },
        });
        forwardedWebhook = res.ok;
      } catch (err) {
        console.error("Failed to forward order webhook:", err);
      }
    }

    if (!storedEncrypted && !forwardedTelegram && !forwardedWebhook) {
      return NextResponse.json(
        { error: "Unable to deliver your order right now. Please try again in a moment." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      orderCode,
      encrypted: storedEncrypted,
      telegramSent: forwardedTelegram,
    });
  } catch (err) {
    console.error("Contact/Order route error:", err);
    return NextResponse.json({ error: "Server error while submitting order." }, { status: 500 });
  }
}
