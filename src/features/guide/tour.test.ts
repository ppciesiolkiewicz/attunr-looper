import assert from "node:assert/strict";
import { test } from "node:test";
import { parseSeen, seenKey, visibleSteps, type TourStep } from "./tour";

const a: TourStep = { target: "a", title: "A", text: "a" };
const c: TourStep = { target: "c", title: "C", text: "c" };

test("drops steps whose target is absent", () => {
  assert.deepEqual(visibleSteps([a, c], (t) => t !== "a"), [c]);
});

test("keeps order", () => {
  assert.deepEqual(visibleSteps([c, a], () => true), [c, a]);
});

test("returns [] when nothing is visible", () => {
  assert.deepEqual(visibleSteps([a, c], () => false), []);
});

test("seenKey", () => {
  assert.equal(seenKey("looper"), "musickit.tour.looper");
});

test("parseSeen", () => {
  assert.equal(parseSeen("1"), true);
  assert.equal(parseSeen(null), false);
  assert.equal(parseSeen("x"), false);
});
