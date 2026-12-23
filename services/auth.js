// Domain Service: Real Auth Crypto (PBKDF2 SHA-256 PIN hashing + Session Token hashing)
// Pure Web Crypto API — works identically on Cloudflare Workers Edge & Node 24.

const TRIVIAL_PINS = new Set(['000000', '111111', '222222', '333333', '444444', '555555', '666666', '777777', '888888', '999999', '123456', '654321']);

export function normalizePhone(phone = '') {
  return String(phone).replace(/\D/g, '').slice(0, 12);
}

export function validatePin(pin = '') {
  const clean = String(pin).trim();
  if (!/^\d{6}$/.test(clean)) return { ok: false, error: 'Mã PIN cần đúng 6 chữ số.' };
  if (TRIVIAL_PINS.has(clean)) return { ok: false, error: 'Mã PIN quá dễ đoán (ví dụ 123456). Vui lòng chọn mã khác.' };
  return { ok: true, clean };
}

function toHex(bytes) {
  return [...bytes].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function fromHex(hex) {
  const out = new Uint8Array(hex.length / 2);
  for (let i = 0; i < out.length; i++) out[i] = parseInt(hex.slice(i * 2, i * 2 + 2), 16);
  return out;
}

export function randomSaltHex(len = 16) {
  const buf = new Uint8Array(len);
  crypto.getRandomValues(buf);
  return toHex(buf);
}

export async function hashPin(pin, saltHex) {
  const enc = new TextEncoder();
  const keyMaterial = await crypto.subtle.importKey('raw', enc.encode(String(pin)), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits(
    { name: 'PBKDF2', salt: fromHex(saltHex), iterations: 100000, hash: 'SHA-256' },
    keyMaterial,
    256
  );
  return toHex(new Uint8Array(bits));
}

export function constantTimeEqualHex(a = '', b = '') {
  if (a.length !== b.length || a.length === 0) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

export async function verifyPin(pin, saltHex, expectedHashHex) {
  const actual = await hashPin(pin, saltHex);
  return constantTimeEqualHex(actual, expectedHashHex);
}

export function generateSessionToken() {
  const buf = new Uint8Array(24);
  crypto.getRandomValues(buf);
  return toHex(buf);
}

export function generateResetCode() {
  const buf = new Uint32Array(1);
  crypto.getRandomValues(buf);
  return String(100000 + (buf[0] % 900000));
}

export async function hashToken(token) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(String(token)));
  return toHex(new Uint8Array(buf));
}
