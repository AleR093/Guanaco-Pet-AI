// Node 22.6+: node --experimental-strip-types --test src/lib/rateLimit.test.ts
import assert from "node:assert/strict";
import { test } from "node:test";
import { clientIp, RATE_MAX, RATE_WINDOW_MS, rateLimit } from "./rateLimit.ts";

test("bloquea tras el máximo y libera al pasar la ventana", () => {
  for (let i = 0; i < RATE_MAX; i++) assert.equal(rateLimit("a", 1000), 0);
  assert.equal(rateLimit("a", 1000), RATE_WINDOW_MS / 1000);
  assert.equal(rateLimit("b", 1000), 0);
  assert.equal(rateLimit("a", 1000 + RATE_WINDOW_MS), 0);
});

test("toma la IP de los encabezados del proxy", () => {
  assert.equal(clientIp(new Headers({ "x-forwarded-for": "1.2.3.4, 10.0.0.1" })), "1.2.3.4");
  assert.equal(clientIp(new Headers({ "x-real-ip": "5.6.7.8", "x-forwarded-for": "1.2.3.4" })), "5.6.7.8");
});
