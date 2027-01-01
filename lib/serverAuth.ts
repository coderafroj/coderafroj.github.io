import type { NextRequest } from "next/server";
import type { DecodedIdToken } from "firebase-admin/auth";
import { getAdminAuth } from "./firebaseAdmin";

export { checkRateLimit, getClientIp } from "./rateLimit";

const DEFAULT_ADMIN_EMAILS = ["codarafroj@gmail.com"];

function getAllowedAdminEmails(): Set<string> {
  const fromEnv = process.env.ADMIN_EMAILS?.split(",")
    .map((e) => e.trim().toLowerCase())
    .filter(Boolean);
  return new Set(fromEnv && fromEnv.length > 0 ? fromEnv : DEFAULT_ADMIN_EMAILS);
}

function getAllowedAdminUids(): Set<string> {
  const fromEnv = process.env.ADMIN_UIDS?.split(",")
    .map((u) => u.trim())
    .filter(Boolean);
  return new Set(fromEnv || []);
}

export type AdminAuthResult =
  | { ok: true; token: DecodedIdToken }
  | { ok: false; status: number; error: string };

/**
 * Verifies a Firebase ID token AND ensures the caller is an explicitly
 * authorized admin (by UID or verified email allowlist).
 */
export async function verifyAdminRequest(req: NextRequest): Promise<AdminAuthResult> {
  const authHeader = req.headers.get("authorization") || "";
  if (!authHeader.startsWith("Bearer ")) {
    return { ok: false, status: 401, error: "Authentication required." };
  }

  const idToken = authHeader.slice(7).trim();
  if (!idToken) {
    return { ok: false, status: 401, error: "Missing bearer token." };
  }

  let auth;
  try {
    auth = await getAdminAuth();
  } catch (err) {
    console.error("Admin SDK configuration error:", err);
    return { ok: false, status: 503, error: "Server auth is not configured." };
  }

  let decoded: DecodedIdToken;
  try {
    decoded = await auth.verifyIdToken(idToken, true);
  } catch {
    return { ok: false, status: 401, error: "Invalid or expired session." };
  }

  const allowedUids = getAllowedAdminUids();
  const allowedEmails = getAllowedAdminEmails();
  const email = decoded.email?.toLowerCase() || "";

  const uidAllowed = allowedUids.size > 0 && allowedUids.has(decoded.uid);
  const emailAllowed = allowedEmails.has(email) && decoded.email_verified !== false;

  if (!uidAllowed && !emailAllowed) {
    return { ok: false, status: 403, error: "You are not authorized for admin access." };
  }

  return { ok: true, token: decoded };
}
