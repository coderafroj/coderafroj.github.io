// Server-only Telegram Bot API utility.
// Reads TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID strictly on the server —
// never expose these via NEXT_PUBLIC_*.

export function isTelegramConfigured(): boolean {
  return Boolean(
    process.env.TELEGRAM_BOT_TOKEN?.trim() &&
      process.env.TELEGRAM_CHAT_ID?.trim()
  );
}

/** Escapes special HTML characters for safe Telegram HTML parse_mode messages. */
export function escapeTelegramHtml(raw: string): string {
  return raw
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Truncates text safely so messages never exceed Telegram's 4096-char limit. */
function clamp(raw: string, max = 900): string {
  const clean = raw.trim();
  return clean.length > max ? `${clean.slice(0, max - 1)}…` : clean;
}

export async function sendTelegramMessage(
  htmlText: string
): Promise<{ ok: boolean; error?: string }> {
  const token = process.env.TELEGRAM_BOT_TOKEN?.trim();
  const chatId = process.env.TELEGRAM_CHAT_ID?.trim();

  if (!token || !chatId) {
    return { ok: false, error: "TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is not set." };
  }

  try {
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        chat_id: chatId,
        text: htmlText.slice(0, 4000),
        parse_mode: "HTML",
        disable_web_page_preview: true,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => "");
      console.error("Telegram API error:", res.status, errBody.slice(0, 200));
      return { ok: false, error: `Telegram API rejected request (status ${res.status}).` };
    }

    return { ok: true };
  } catch (err) {
    console.error("Telegram send error:", err);
    return { ok: false, error: "Network error contacting Telegram API." };
  }
}

export interface OrderNotificationInput {
  orderCode: string;
  name: string;
  email: string;
  phone?: string;
  brandName?: string;
  service: string;
  goal: string;
  timeline: string;
  budget: string;
  extras: string[];
  message: string;
  encrypted: boolean;
}

export function formatOrderTelegramMessage(order: OrderNotificationInput): string {
  const lines = [
    `<b>NEW PROJECT ORDER — ${escapeTelegramHtml(order.orderCode)}</b>`,
    `━━━━━━━━━━━━━━━━━━`,
    `<b>Name:</b> ${escapeTelegramHtml(clamp(order.name, 100))}`,
    `<b>Email:</b> ${escapeTelegramHtml(clamp(order.email, 160))}`,
  ];

  if (order.phone) {
    lines.push(`<b>Phone:</b> ${escapeTelegramHtml(clamp(order.phone, 30))}`);
  }
  if (order.brandName) {
    lines.push(`<b>Brand:</b> ${escapeTelegramHtml(clamp(order.brandName, 120))}`);
  }

  lines.push(
    `<b>Service:</b> ${escapeTelegramHtml(clamp(order.service, 80))}`,
    `<b>Goal:</b> ${escapeTelegramHtml(clamp(order.goal, 120))}`,
    `<b>Timeline:</b> ${escapeTelegramHtml(clamp(order.timeline, 80))}`,
    `<b>Budget:</b> ${escapeTelegramHtml(clamp(order.budget, 60))}`
  );

  if (order.extras.length > 0) {
    lines.push(
      `<b>Extras:</b> ${escapeTelegramHtml(clamp(order.extras.join(", "), 240))}`
    );
  }

  lines.push(
    ``,
    `<b>Brief:</b>`,
    escapeTelegramHtml(clamp(order.message, 1200)),
    ``,
    order.encrypted
      ? `Stored encrypted (AES-256-GCM) in Admin Panel.`
      : `Note: Set ENCRYPTION_KEY + Firebase Admin to store in Admin Panel.`
  );

  return lines.join("\n");
}
