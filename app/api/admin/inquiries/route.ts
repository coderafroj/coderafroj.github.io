import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { verifyAdminRequest, checkRateLimit, getClientIp } from "@/lib/serverAuth";
import { getAdminDb, isAdminConfigured } from "@/lib/firebaseAdmin";
import { decryptText } from "@/lib/crypto";
import type { InquiryItem } from "@/lib/types";

const patchSchema = z.object({
  id: z.string().min(1).max(120),
  read: z.boolean(),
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
    const snapshot = await getAdminDb()
      .collection("inquiries")
      .orderBy("createdAt", "desc")
      .limit(100)
      .get();

    const inquiries: InquiryItem[] = snapshot.docs.map((doc) => {
      const data = doc.data();
      return {
        id: doc.id,
        name: safeDecrypt(data.name, "Unknown"),
        email: safeDecrypt(data.email, ""),
        service: safeDecrypt(data.service, "General"),
        budget: safeDecrypt(data.budget, "Not specified"),
        message: safeDecrypt(data.message, ""),
        encrypted: Boolean(data.encrypted),
        read: Boolean(data.read),
        createdAt: typeof data.createdAt === "number" ? data.createdAt : 0,
      };
    });

    return NextResponse.json({ inquiries });
  } catch (err) {
    console.error("Failed to fetch inquiries:", err);
    return NextResponse.json({ error: "Could not load inquiries." }, { status: 500 });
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
  try {
    await getAdminDb().collection("inquiries").doc(parsed.data.id).update({
      read: parsed.data.read,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Failed to update inquiry:", err);
    return NextResponse.json({ error: "Could not update inquiry." }, { status: 500 });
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
    await getAdminDb().collection("inquiries").doc(parsed.data.id).delete();
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Failed to delete inquiry:", err);
    return NextResponse.json({ error: "Could not delete inquiry." }, { status: 500 });
  }
}
