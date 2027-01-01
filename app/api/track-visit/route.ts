import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
import {
  escapeTelegramHtml,
  isTelegramConfigured,
  sendTelegramMessage,
} from "@/lib/telegram";

const visitSchema = z.object({
  path: z.string().trim().min(1).max(160),
  referrer: z.string().trim().max(260).optional().default(""),
  screen: z.string().trim().max(32).optional().default(""),
});

const BOT_UA_PATTERN =
  /bot|crawl|spider|slurp|mediapartners|facebookexternalhit|lighthouse|headless|preview|bingpreview|whatsapp/i;

function parseDevice(ua: string): string {
  if (/ipad|tablet/i.test(ua)) return "Tablet";
  if (/mobi|android|iphone/i.test(ua)) return "Mobile";
  return "Desktop";
}

function safeReferrerHost(raw: string): string {
  if (!raw) return "Direct";
  try {
    const parsed = new URL(raw);
    return parsed.hostname || "Direct";
  } catch {
    return "Direct";
  }
}

export async function POST(req: NextRequest) {
  if (!isTelegramConfigured()) {
    return NextResponse.json({ ok: true, skipped: true });
  }

  const ua = req.headers.get("user-agent") || "";
  if (BOT_UA_PATTERN.test(ua)) {
    return NextResponse.json({ ok: true, skipped: true });
  }

  // Strict per-IP rate limit so nobody can spam the Telegram bot.
  const ip = getClientIp(req);
  const rate = checkRateLimit(`visit:${ip}`, 3, 10 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json({ ok: true, skipped: true });
  }

  const parsed = visitSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ ok: false }, { status: 400 });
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
  const device = parseDevice(ua);
  const source = safeReferrerHost(parsed.data.referrer);
  const timeIst = new Date().toLocaleString("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  const text = [
    `<b>NEW SITE VISITOR</b>`,
    `<b>Page:</b> ${escapeTelegramHtml(parsed.data.path)}`,
    `<b>Device:</b> ${escapeTelegramHtml(device)}${parsed.data.screen ? ` (${escapeTelegramHtml(parsed.data.screen)})` : ""}`,
    `<b>Source:</b> ${escapeTelegramHtml(source)}`,
    `<b>Location:</b> ${escapeTelegramHtml(location)}`,
    `<b>Time:</b> ${escapeTelegramHtml(timeIst)} IST`,
  ].join("\n");

  const result = await sendTelegramMessage(text);
  return NextResponse.json({ ok: result.ok });
}
