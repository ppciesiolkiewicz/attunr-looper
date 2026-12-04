import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { BUILTIN_CABS, BUILTIN_MODELS, CAB_MATCHED, resolveCab } from "./builtins";
import { readNam } from "./info";
import { GUITAR_AMPS } from "@/features/instruments/model";

const pub = (url: string) => path.join(process.cwd(), "public", url);

test("every built-in model is in public/nam, reads, and names a cab that exists", () => {
  for (const m of BUILTIN_MODELS) {
    assert.ok(m.id < 0, `${m.name}: built-in ids are negative`);
    const read = readNam(fs.readFileSync(pub(`nam/models/${m.file}`), "utf8"), m.file);
    assert.ok(read.ok, `${m.name}: ${read.ok ? "" : read.error}`);
    assert.ok(BUILTIN_CABS.some((c) => c.id === m.cab), `${m.name}: cab ${m.cab}`);
  }
  assert.equal(new Set(BUILTIN_MODELS.map((m) => m.id)).size, BUILTIN_MODELS.length);
});

test("every cab file is in public/nam, with the licence beside them", () => {
  for (const c of BUILTIN_CABS) assert.ok(c.id > 0 && fs.existsSync(pub(`nam/irs/${c.file}`)), c.name);
  assert.ok(fs.existsSync(pub("nam/LICENSE-TONE3000.txt")));
});

test("the cab: matched follows the model, none for a model a person added, a chosen one wins", () => {
  assert.equal(resolveCab(CAB_MATCHED, -6)?.file, "mesa.wav");
  assert.equal(resolveCab(CAB_MATCHED, 3), null);
  assert.equal(resolveCab(0, -6), null);
  assert.equal(resolveCab(2, 3)?.file, "celestion.wav");
});

test("each amp of the guitar rig finds a built-in model by its words", () => {
  for (const a of GUITAR_AMPS) {
    const hits = BUILTIN_MODELS.filter((m) => a.find.split(" ").every((w) => m.name.toLowerCase().includes(w)));
    assert.equal(hits.length, 1, a.name);
  }
});
