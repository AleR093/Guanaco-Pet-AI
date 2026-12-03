export const RATE_MAX = 5;
export const RATE_WINDOW_MS = 15 * 60 * 1000;

// shortcut: memoria por instancia (se reinicia al desplegar, no se comparte entre instancias); pasar a Redis/Upstash si hay abuso.
const hits = new Map<string, number[]>();

/** Registra un intento. Devuelve 0 si se permite, o los segundos que faltan si la IP superó el límite. */
export function rateLimit(ip: string, now = Date.now()): number {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) return Math.ceil((recent[0] + RATE_WINDOW_MS - now) / 1000);
  hits.set(ip, [...recent, now]);
  if (hits.size > 5000) {
    for (const [k, v] of hits) if (now - v[v.length - 1] >= RATE_WINDOW_MS) hits.delete(k);
  }
  return 0;
}

/** Confía en los encabezados del proxy (Vercel los sobrescribe); sin proxy delante se pueden falsificar. */
export const clientIp = (h: Headers) =>
  h.get("x-real-ip")?.trim() || h.get("x-forwarded-for")?.split(",")[0].trim() || "desconocida";
