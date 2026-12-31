import { createCipheriv, createDecipheriv, createHash, randomBytes, timingSafeEqual } from "crypto";

// Server-only authenticated encryption utility using Node's built-in crypto
// (AES-256-GCM). Every ciphertext includes a random 12-byte IV and a 16-byte
// GCM authentication tag so any tampering is detected immediately on decrypt.

const ALGORITHM = "aes-256-gcm";
const PREFIX = "enc:v1";

function getKeyBuffer(): Buffer {
  const raw = process.env.ENCRYPTION_KEY?.trim();
  if (!raw) {
    throw new Error("ENCRYPTION_KEY env var is not configured on the server.");
  }

  // Accept 64-char hex key directly, or derive a 32-byte key with SHA-256.
  if (/^[0-9a-fA-F]{64}$/.test(raw)) {
    return Buffer.from(raw, "hex");
  }
  return createHash("sha256").update(raw, "utf8").digest();
}

export function isEncryptionConfigured(): boolean {
  return Boolean(process.env.ENCRYPTION_KEY?.trim());
}

/** Encrypts UTF-8 text using AES-256-GCM and returns a versioned string. */
export function encryptText(plainText: string): string {
  const key = getKeyBuffer();
  const iv = randomBytes(12);
  const cipher = createCipheriv(ALGORITHM, key, iv);
  const encrypted = Buffer.concat([cipher.update(plainText, "utf8"), cipher.final()]);
  const authTag = cipher.getAuthTag();
  return `${PREFIX}:${iv.toString("base64")}:${authTag.toString("base64")}:${encrypted.toString("base64")}`;
}

/** Decrypts a string previously produced by encryptText(). Throws if tampered. */
export function decryptText(payload: string): string {
  if (!payload.startsWith(`${PREFIX}:`)) {
    return payload;
  }
  const parts = payload.split(":");
  if (parts.length !== 5) {
    throw new Error("Malformed encrypted payload.");
  }
  const [, , ivB64, tagB64, dataB64] = parts;
  const key = getKeyBuffer();
  const iv = Buffer.from(ivB64, "base64");
  const authTag = Buffer.from(tagB64, "base64");
  const data = Buffer.from(dataB64, "base64");

  const decipher = createDecipheriv(ALGORITHM, key, iv);
  decipher.setAuthTag(authTag);
  const decrypted = Buffer.concat([decipher.update(data), decipher.final()]);
  return decrypted.toString("utf8");
}

export function sha256Hex(value: string): string {
  return createHash("sha256").update(value, "utf8").digest("hex");
}

export function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}
