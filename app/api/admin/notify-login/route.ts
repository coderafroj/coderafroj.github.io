import { NextRequest, NextResponse } from "next/server";
import { verifyAdminRequest, checkRateLimit, getClientIp } from "@/lib/serverAuth";
import {
  escapeTelegramHtml,
  isTelegramConfigured,
  sendTelegramMessage,
} from "@/lib/telegram";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  if (!isTelegramConfigured()) {
    return NextResponse.json({ ok: true, skipped: true });
  }

  const ip = getClientIp(req);
  const rate = checkRateLimit(`admin-login:${ip}`, 5, 10 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json({ ok: true, skipped: true });
  }

  const auth = await verifyAdminRequest(req);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  const country = req.headers.get("x-vercel-ip-country") || "";
  const cityRaw = req.headers.get("x-vercel-ip-city") || "";
  let city = "";
  try {
    city = cityRaw ? decodeURIComponent(cityRaw) : "";
  } catch {
    city = cityRaw;
  }
  const location = [city, country].filter(Boolean).join(", ") || "Unknown";

  const timeIst = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  await sendTelegramMessage(
    [
      `<b>ADMIN LOGIN ALERT</b>`,
      `<b>Account:</b> ${escapeTelegramHtml(auth.token.email || auth.token.uid)}`,
      `<b>Location:</b> ${escapeTelegramHtml(location)}`,
      `<b>Time:</b> ${escapeTelegramHtml(timeIst)} IST`,
    ].join("\n")
  );

  return NextResponse.json({ ok: true });
}
