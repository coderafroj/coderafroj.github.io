// Server-only Firebase Admin SDK — loaded dynamically on demand so routes
// that don't need Admin (or run without Admin env vars set) NEVER crash at
// cold-start in Vercel serverless functions.

import type { App } from "firebase-admin/app";
import type { Auth } from "firebase-admin/auth";
import type { Firestore } from "firebase-admin/firestore";

let cachedApp: App | null = null;

export function isAdminConfigured(): boolean {
  return Boolean(
    process.env.FIREBASE_ADMIN_PROJECT_ID?.trim() &&
      process.env.FIREBASE_ADMIN_CLIENT_EMAIL?.trim() &&
      process.env.FIREBASE_ADMIN_PRIVATE_KEY?.trim()
  );
}

async function getAdminApp(): Promise<App> {
  if (cachedApp) return cachedApp;

  const { initializeApp, getApps, cert } = await import("firebase-admin/app");
  if (getApps().length) {
    cachedApp = getApps()[0];
    return cachedApp;
  }

  const projectId = process.env.FIREBASE_ADMIN_PROJECT_ID?.trim();
  const clientEmail = process.env.FIREBASE_ADMIN_CLIENT_EMAIL?.trim();
  const privateKey = process.env.FIREBASE_ADMIN_PRIVATE_KEY?.replace(/\\n/g, "\n");

  if (!projectId || !clientEmail || !privateKey) {
    throw new Error(
      "Firebase Admin env vars missing. Set FIREBASE_ADMIN_PROJECT_ID, " +
        "FIREBASE_ADMIN_CLIENT_EMAIL and FIREBASE_ADMIN_PRIVATE_KEY."
    );
  }

  cachedApp = initializeApp({
    credential: cert({ projectId, clientEmail, privateKey }),
  });
  return cachedApp;
}

export async function getAdminAuth(): Promise<Auth> {
  const [{ getAuth }, app] = await Promise.all([
    import("firebase-admin/auth"),
    getAdminApp(),
  ]);
  return getAuth(app);
}

export async function getAdminDb(): Promise<Firestore> {
  const [{ getFirestore }, app] = await Promise.all([
    import("firebase-admin/firestore"),
    getAdminApp(),
  ]);
  return getFirestore(app);
}
