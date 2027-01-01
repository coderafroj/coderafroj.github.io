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
  const ip = getClientIp(req);
  const rate = checkRateLimit(`tg-test:${ip}`, 5, 5 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Please wait a moment before testing again." },
      { status: 429 }
    );
  }

  const auth = await verifyAdminRequest(req);
  if (!auth.ok) {
    return NextResponse.json({ error: auth.error }, { status: auth.status });
  }

  if (!isTelegramConfigured()) {
    return NextResponse.json(
      {
        error:
          "Set TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID in Vercel Environment Variables (or .env.local).",
      },
      { status: 503 }
    );
  }

  const email = auth.token.email || "admin";
  const result = await sendTelegramMessage(
    [
      `<b>TELEGRAM CONNECTED</b>`,
      `Your Codarafroj Control Panel is linked successfully.`,
      `<b>Triggered by:</b> ${escapeTelegramHtml(email)}`,
      `Orders &amp; site visitor alerts will arrive right here.`,
    ].join("\n")
  );

  if (!result.ok) {
    return NextResponse.json(
      { error: result.error || "Telegram test failed." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
