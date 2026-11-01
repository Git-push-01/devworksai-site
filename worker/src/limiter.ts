import { DurableObject } from 'cloudflare:workers';

interface WindowState {
  start: number;
  count: number;
  last: number;
}

export type ReserveResult =
  | { ok: true; remaining: number }
  | { ok: false; reason: 'limit' | 'gap'; retryAfterSec: number };

// One instance per hashed client (and one "global" instance). A Durable Object serializes
// access, so the counter cannot be raced by parallel requests the way KV can.
export class Limiter extends DurableObject {
  async reserve(limit: number, windowMs: number, minGapMs: number): Promise<ReserveResult> {
    return this.ctx.storage.transaction(async (txn) => {
      const now = Date.now();
      let s = await txn.get<WindowState>('w');
      if (!s || now - s.start >= windowMs) s = { start: now, count: 0, last: 0 };

      if (minGapMs > 0 && s.last && now - s.last < minGapMs) {
        return { ok: false, reason: 'gap', retryAfterSec: Math.ceil((minGapMs - (now - s.last)) / 1000) } as const;
      }
      if (s.count >= limit) {
        return { ok: false, reason: 'limit', retryAfterSec: Math.ceil((s.start + windowMs - now) / 1000) } as const;
      }

      s.count += 1;
      s.last = now;
      await txn.put('w', s);
      // The expiry only moves when a new window opens, so set it once per window.
      if (s.count === 1) await this.ctx.storage.setAlarm(s.start + windowMs + 1000);
      return { ok: true, remaining: limit - s.count } as const;
    });
  }

  // Give back a slot when the upstream model call failed and cost nothing.
  async refund(): Promise<void> {
    await this.ctx.storage.transaction(async (txn) => {
      const s = await txn.get<WindowState>('w');
      if (s && s.count > 0) {
        s.count -= 1;
        s.last = 0;
        await txn.put('w', s);
      }
    });
  }

  async alarm(): Promise<void> {
    await this.ctx.storage.deleteAll();
  }
}
