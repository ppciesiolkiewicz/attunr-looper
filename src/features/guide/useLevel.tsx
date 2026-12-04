"use client";

import { useCallback, useContext, useSyncExternalStore } from "react";
import { DEFAULT_LEVEL, effectiveLevel, higher, isLevel, resolveLevel, stepDown, stepUp, type Level } from "./levels";
import { LevelPinContext, PageIdContext } from "./pageContext";

/*
 * The view (Simple, Standard, Advanced) and the per-page views, kept in localStorage. Until it loads, and in the
 * server render, the view is the default.
 */
type About = { level: Level; levelPages: Record<string, Level>; levelOffered: Level | null };

const KEY = "looper.view-level";
const EMPTY: Record<string, Level> = {};
const START: About = { level: DEFAULT_LEVEL, levelPages: EMPTY, levelOffered: null };

let state: About | null = null;
const listeners = new Set<() => void>();

function load(): About {
  if (state) return state;
  state = START;
  try {
    const raw = JSON.parse(window.localStorage.getItem(KEY) ?? "null");
    if (raw && typeof raw === "object") {
      const pages: Record<string, Level> = {};
      if (raw.levelPages && typeof raw.levelPages === "object") {
        for (const [k, v] of Object.entries(raw.levelPages)) if (isLevel(v)) pages[k] = v;
      }
      state = {
        level: isLevel(raw.level) ? raw.level : DEFAULT_LEVEL,
        levelPages: pages,
        levelOffered: isLevel(raw.levelOffered) ? raw.levelOffered : null,
      };
    }
  } catch { /* storage unavailable or broken: the default */ }
  return state;
}

function update(fn: (a: About) => About) {
  const next = fn(load());
  if (next === state) return;
  state = next;
  try { window.localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* ignore */ }
  listeners.forEach((l) => l());
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  // pick up the stored value after hydration
  queueMicrotask(fn);
  return () => { listeners.delete(fn); };
}

function setGlobalLevel(l: Level) {
  update((a) => ({ ...a, level: l, levelPages: {} }));
}

/** A view was offered (taken or not): it is not offered again. */
export function markLevelOffered(l: Level) {
  update((a) => ({ ...a, levelOffered: a.levelOffered ? higher(a.levelOffered, l) : l }));
}

function setOverride(pageId: string, l: Level) {
  update((a) => ({ ...a, levelPages: { ...a.levelPages, [pageId]: l } }));
}

const getGlobal = () => load().level;
const getServerGlobal = () => DEFAULT_LEVEL;
const getOverrides = () => load().levelPages;
const getServerOverrides = (): Record<string, Level> => EMPTY;
const getOffered = () => load().levelOffered;
const getServerOffered = (): Level | null => null;
const getLoaded = () => state !== null;
const getServerLoaded = () => false;

/** The global view with what the offer needs: the highest view already offered, and whether the stored view has loaded. */
export function useLevelOffer(): { global: Level; offered: Level | null; loaded: boolean } {
  const global = useSyncExternalStore(subscribe, getGlobal, getServerGlobal);
  const offered = useSyncExternalStore(subscribe, getOffered, getServerOffered);
  const loaded = useSyncExternalStore(subscribe, getLoaded, getServerLoaded);
  return { global, offered, loaded };
}

/**
 * The level in force for a page: a `LevelPin` above wins, else the page's own override if set, else the global one.
 * Works without a GuideProvider.
 */
export function useLevel(pageId?: string): {
  level: Level;
  global: Level;
  setGlobal(l: Level): void;
  showMore(): void;
  showLess(): void;
  overridden: boolean;
} {
  const ctxId = useContext(PageIdContext);
  const id = pageId ?? ctxId;
  const g = useSyncExternalStore(subscribe, getGlobal, getServerGlobal);
  const o = useSyncExternalStore(subscribe, getOverrides, getServerOverrides);
  const pin = useContext(LevelPinContext);
  const override = id ? o[id] ?? null : null;
  const level = resolveLevel(g, override, pin ?? null);
  const showMore = useCallback(() => {
    const { level: global, levelPages } = load();
    if (id) setOverride(id, stepUp(effectiveLevel(global, levelPages[id] ?? null)));
    else setGlobalLevel(stepUp(global));
  }, [id]);
  const showLess = useCallback(() => {
    const { level: global, levelPages } = load();
    if (id) setOverride(id, stepDown(effectiveLevel(global, levelPages[id] ?? null)));
    else setGlobalLevel(stepDown(global));
  }, [id]);
  return { level, global: g, setGlobal: setGlobalLevel, showMore, showLess, overridden: override !== null };
}
