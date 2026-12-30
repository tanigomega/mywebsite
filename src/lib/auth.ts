// 管理画面のログイン（自分ひとり用）。
// パスワードと署名用の鍵は .env.local に置きます（.env.example を参照）。
// このファイルはサーバーでだけ使います。クライアントコンポーネントから import しないでください。

import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE_NAME = "admin_session";
const SESSION_DAYS = 7;

function getSecret() {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) return null;
  return secret;
}

// 管理画面のパスワード。公開サイト（Vercel）では誰でもログインを試せるので、短いものは使わせない
const MIN_PUBLIC_PASSWORD = 16;
function getPassword() {
  const password = process.env.ADMIN_PASSWORD;
  if (!password) return null;
  if (process.env.VERCEL && password.length < MIN_PUBLIC_PASSWORD) return null;
  return password;
}

// 管理画面が使える状態か（環境変数の設定がそろっているか）
export function isAdminConfigured() {
  return getPassword() !== null && getSecret() !== null;
}

// 文字列の長さに関係なく、同じ時間で比較する（比較時間から推測されないように）
function safeEqual(a: string, b: string) {
  const ha = createHash("sha256").update(a).digest();
  const hb = createHash("sha256").update(b).digest();
  return timingSafeEqual(ha, hb);
}

export function checkPassword(input: string) {
  const password = getPassword();
  if (!password) return false;
  return safeEqual(input, password);
}

function sign(value: string, secret: string) {
  return createHmac("sha256", secret).update(value).digest("base64url");
}

// Cookie の中身は「有効期限.署名」。署名が鍵と合わないものは偽物として扱う
export async function createSession() {
  const secret = getSecret();
  if (!secret) throw new Error("SESSION_SECRET が設定されていません");
  const expires = Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000;
  const payload = String(expires);
  const cookieStore = await cookies();
  cookieStore.set(COOKIE_NAME, `${payload}.${sign(payload, secret)}`, {
    httpOnly: true, // JavaScript から読めないようにする
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    expires: new Date(expires),
  });
}

export async function deleteSession() {
  const cookieStore = await cookies();
  cookieStore.delete(COOKIE_NAME);
}

export async function isLoggedIn() {
  const secret = getSecret();
  if (!secret) return false;
  const value = (await cookies()).get(COOKIE_NAME)?.value;
  if (!value) return false;
  const [payload, signature] = value.split(".");
  if (!payload || !signature) return false;
  if (!safeEqual(signature, sign(payload, secret))) return false;
  return Number(payload) > Date.now();
}

// ---- 総当たり対策：同じ接続元から何度も間違えたらしばらく受け付けない ----
// Vercel ではサーバーが複数に分かれることがあり、この回数は確実には数えられない。
// 公開サイトでは、16文字以上のパスワードと Vercel の Firewall のルールもあわせて守る
const MAX_FAILURES = 5;
const LOCK_MS = 15 * 60 * 1000;
const failures = new Map<string, { count: number; until: number }>();

export function isLockedOut(key: string) {
  const f = failures.get(key);
  return Boolean(f && f.count >= MAX_FAILURES && f.until > Date.now());
}

export function recordFailure(key: string) {
  const f = failures.get(key);
  const expired = !f || f.until <= Date.now();
  failures.set(key, {
    count: expired ? 1 : f.count + 1,
    until: Date.now() + LOCK_MS,
  });
}

export function clearFailures(key: string) {
  failures.delete(key);
}
