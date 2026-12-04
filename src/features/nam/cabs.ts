"use client";

import { cabUrl, type BuiltinCab } from "./builtins";

/** Decoded impulse responses, one per cab and audio context, fetched when a cab is first used. */
const decoded = new WeakMap<BaseAudioContext, Map<number, Promise<AudioBuffer>>>();

export function loadCabIr(ctx: BaseAudioContext, cab: BuiltinCab): Promise<AudioBuffer> {
  let byCab = decoded.get(ctx);
  if (!byCab) decoded.set(ctx, (byCab = new Map()));
  let p = byCab.get(cab.id);
  if (!p) {
    p = (async () => {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 20000);
      try {
        const res = await fetch(cabUrl(cab), { signal: ctrl.signal });
        if (!res.ok) throw new Error(`${cab.name}: the cab file did not load (${res.status}).`);
        return await ctx.decodeAudioData(await res.arrayBuffer());
      } catch (e) {
        if (ctrl.signal.aborted) throw new Error(`${cab.name}: the cab file took too long to load.`);
        throw e;
      } finally {
        clearTimeout(timer);
      }
    })();
    p.catch(() => byCab.delete(cab.id));
    byCab.set(cab.id, p);
  }
  return p;
}
