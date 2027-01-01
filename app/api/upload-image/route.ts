import { NextRequest, NextResponse } from "next/server";
import { verifyAdminRequest, checkRateLimit, getClientIp } from "@/lib/serverAuth";
import {
  uploadImageSchema,
  detectSafeImageType,
  MAX_IMAGE_BYTES,
} from "@/lib/security";
import { sha256Hex } from "@/lib/crypto";

// Server-only GitHub Contents API image uploader.
// Hardened with:
// - Verified Firebase ID token + explicit admin email/UID allowlist
// - Sliding-window rate limiting
// - Zod input validation
// - Magic-byte raster image verification (blocks SVG/HTML XSS payloads)
// - 5 MB size cap & non-guessable hashed filenames

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  try {
    const ip = getClientIp(req);
    const rate = checkRateLimit(`upload:${ip}`, 20, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        { error: "Too many uploads. Please wait before trying again." },
        { status: 429, headers: { "Retry-After": String(rate.retryAfterSec) } }
      );
    }

    const authResult = await verifyAdminRequest(req);
    if (!authResult.ok) {
      return NextResponse.json({ error: authResult.error }, { status: authResult.status });
    }

    const rawBody = await req.json().catch(() => null);
    const parsed = uploadImageSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid upload payload." },
        { status: 400 }
      );
    }

    const token = process.env.GITHUB_TOKEN;
    const owner = process.env.GITHUB_REPO_OWNER;
    const repo = process.env.GITHUB_REPO_NAME;
    const branch = process.env.GITHUB_BRANCH || "main";

    if (!token || !owner || !repo) {
      return NextResponse.json(
        { error: "GitHub upload is not configured on the server." },
        { status: 503 }
      );
    }

    const { base64, fileName } = parsed.data;
    const cleanBase64 = base64.includes(",") ? base64.split(",")[1] : base64;
    const buffer = Buffer.from(cleanBase64, "base64");

    if (buffer.length === 0 || buffer.length > MAX_IMAGE_BYTES) {
      return NextResponse.json(
        { error: "Image must be smaller than 5 MB." },
        { status: 413 }
      );
    }

    const detected = detectSafeImageType(buffer);
    if (!detected) {
      return NextResponse.json(
        { error: "Only valid PNG, JPEG, WebP, or GIF images are allowed." },
        { status: 400 }
      );
    }

    const hash = sha256Hex(`${fileName}:${Date.now()}:${buffer.length}`).slice(0, 10);
    const safeStem = fileName
      .replace(/\.[^.]+$/, "")
      .replace(/[^a-zA-Z0-9_-]/g, "-")
      .replace(/-+/g, "-")
      .slice(0, 40) || "image";
    const safeName = `${Date.now()}-${safeStem}-${hash}.${detected.ext}`;
    const path = `project-images/${safeName}`;

    const ghResponse = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${path}`,
      {
        method: "PUT",
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/vnd.github+json",
          "Content-Type": "application/json",
          "X-GitHub-Api-Version": "2022-11-28",
        },
        body: JSON.stringify({
          message: `chore: upload project image ${safeName}`,
          content: buffer.toString("base64"),
          branch,
        }),
      }
    );

    if (!ghResponse.ok) {
      console.error("GitHub upload error status:", ghResponse.status);
      return NextResponse.json(
        { error: `GitHub upload failed (status ${ghResponse.status}).` },
        { status: 502 }
      );
    }

    const rawUrl = `https://raw.githubusercontent.com/${owner}/${repo}/${branch}/${path}`;
    return NextResponse.json({ url: rawUrl, mime: detected.mime, size: buffer.length });
  } catch (err) {
    console.error("Unexpected upload error:", err);
    return NextResponse.json({ error: "Internal upload error." }, { status: 500 });
  }
}
