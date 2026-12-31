import { NextRequest, NextResponse } from "next/server";
import { contactPayloadSchema } from "@/lib/security";
import { checkRateLimit, getClientIp } from "@/lib/serverAuth";
import { encryptText, isEncryptionConfigured } from "@/lib/crypto";
import { getAdminDb, isAdminConfigured } from "@/lib/firebaseAdmin";

// Public contact endpoint:
// 1. Rate limited per IP + honeypot bot trap.
// 2. Strictly validated with Zod.
// 3. Stores inquiry encrypted with AES-256-GCM in server-only Firestore `inquiries`
//    when Firebase Admin + ENCRYPTION_KEY are configured.
// 4. Also forwards to optional GETFORM_ENDPOINT webhook so messages never get lost.

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const rate = checkRateLimit(`contact:${ip}`, 5, 15 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many messages sent. Please try again shortly." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
      );
    }

    const rawBody = await req.json().catch(() => null);
    const parsed = contactPayloadSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid message fields." },
        { status: 400 }
      );
    }

    const { name, email, service, budget, message, website } = parsed.data;

    // Silent success for honeypot bots.
    if (website.trim().length > 0) {
      return NextResponse.json({ ok: true });
    }

    let storedEncrypted = false;
    let forwardedWebhook = false;

    if (isAdminConfigured() && isEncryptionConfigured()) {
      try {
        const db = getAdminDb();
        await db.collection("inquiries").add({
          name: encryptText(name),
          email: encryptText(email),
          service: encryptText(service),
          budget: encryptText(budget),
          message: encryptText(message),
          encrypted: true,
          read: false,
          createdAt: Date.now(),
        });
        storedEncrypted = true;
      } catch (err) {
        console.error("Failed to store encrypted inquiry:", err);
      }
    }

    const getformEndpoint = process.env.GETFORM_ENDPOINT?.trim() || "https://getform.io/f/bpjpkmzb";
    if (getformEndpoint && getformEndpoint.startsWith("https://")) {
      try {
        const formData = new FormData();
        formData.append("name", name);
        formData.append("email", email);
        formData.append("service", service);
        formData.append("budget", budget);
        formData.append("message", message);
        const res = await fetch(getformEndpoint, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" },
        });
        forwardedWebhook = res.ok;
      } catch (err) {
        console.error("Failed to forward contact webhook:", err);
      }
    }

    if (!storedEncrypted && !forwardedWebhook) {
      return NextResponse.json(
        { error: "Unable to deliver your message right now. Please email directly." },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      encrypted: storedEncrypted,
    });
  } catch (err) {
    console.error("Contact route error:", err);
    return NextResponse.json({ error: "Server error while sending message." }, { status: 500 });
  }
}
