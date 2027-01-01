import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { verifyAdminRequest, checkRateLimit, getClientIp } from "@/lib/serverAuth";
import { getAdminDb, isAdminConfigured } from "@/lib/firebaseAdmin";
import { decryptText } from "@/lib/crypto";
import type { InquiryItem, OrderStatus } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const patchSchema = z.object({
  id: z.string().min(1).max(120),
  read: z.boolean().optional(),
  status: z.enum(["new", "review", "active", "completed"]).optional(),
});

const deleteSchema = z.object({
  id: z.string().min(1).max(120),
});

function safeDecrypt(value: unknown, fallback = ""): string {
  if (typeof value !== "string") return fallback;
  try {
    return decryptText(value);
  } catch {
    return "[Unable to decrypt — check ENCRYPTION_KEY]";
  }
}

function safeExtras(value: unknown): string[] {
  const raw = safeDecrypt(value, "");
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : [];
  } catch {
    return raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
  }
}

function safeStatus(value: unknown): OrderStatus {
  if (value === "review" || value === "active" || value === "completed") return value;
  return "new";
}

export async function GET(req: NextRequest) {
  const ip = getClientIp(req);
  const rate = checkRateLimit(`inquiries:get:${ip}`, 60, 5 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json({ error: "Rate limit exceeded." }, { status: 429 });
  }

  const auth = await verifyAdminRequest(req);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  if (!isAdminConfigured()) {
    return NextResponse.json({ error: "Firebase Admin is not configured." }, { status: 503 });
  }

  try {
    const db = await getAdminDb();
    const snapshot = await db
      .collection("inquiries")
      .orderBy("createdAt", "desc")
      .limit(150)
      .get();

    const inquiries: InquiryItem[] = snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        orderCode: typeof data.orderCode === "string" ? data.orderCode : `CA-${doc.id.slice(0, 6).toUpperCase()}`,
        name: safeDecrypt(data.name, "Unknown"),
        email: safeDecrypt(data.email, ""),
        phone: safeDecrypt(data.phone, ""),
        brandName: safeDecrypt(data.brandName, ""),
        service: safeDecrypt(data.service, "General"),
        goal: safeDecrypt(data.goal, "Not specified"),
        timeline: safeDecrypt(data.timeline, "Flexible"),
        budget: safeDecrypt(data.budget, "Not specified"),
        extras: safeExtras(data.extras),
        message: safeDecrypt(data.message, ""),
        status: safeStatus(data.status),
        encrypted: Boolean(data.encrypted),
        read: Boolean(data.read),
        createdAt: typeof data.createdAt === "number" ? data.createdAt : 0,
      };
    });

    return NextResponse.json({ inquiries });
  } catch (err) {
    console.error("Failed to fetch orders:", err);
    return NextResponse.json({ error: "Could not load orders." }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  const auth = await verifyAdminRequest(req);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  const parsed = patchSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const updateData: Record<string, unknown> = {};
  if (typeof parsed.data.read === "boolean") updateData.read = parsed.data.read;
  if (parsed.data.status) updateData.status = parsed.data.status;
  if (Object.keys(updateData).length === 0) {
    return NextResponse.json({ error: "Nothing to update." }, { status: 400 });
  }

  try {
    const db = await getAdminDb();
    await db.collection("inquiries").doc(parsed.data.id).update(updateData);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Failed to update order:", err);
    return NextResponse.json({ error: "Could not update order." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const auth = await verifyAdminRequest(req);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }
  const parsed = deleteSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
  try {
    const db = await getAdminDb();
    await db.collection("inquiries").doc(parsed.data.id).delete();
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Failed to delete order:", err);
    return NextResponse.json({ error: "Could not delete order." }, { status: 500 });
  }
}
