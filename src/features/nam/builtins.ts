/**
 * The amp models and cabinet impulse responses that ship with the app, in `public/nam/` (TONE3000, MIT: `public/nam/LICENSE-TONE3000.txt`).
 * The captures are of the amp alone (`gear_type: "amp"`), so each one names the cab that suits it.
 *
 * Built-in models have negative ids, so they never meet the ids of models a person adds (IndexedDB counts up from 1).
 * Names say how the amp sounds: no maker's names, which are trademarks.
 */

export interface BuiltinCab {
  /** the value of the NAM effect's `cab` parameter */
  id: number;
  name: string;
  file: string;
}

export interface BuiltinModel {
  id: number;
  name: string;
  file: string;
  /** the cab it plays through when the effect's cab is "Matched to the amp" */
  cab: number;
}

export const BUILTIN_CABS: BuiltinCab[] = [
  { id: 1, name: "Open-back cab", file: "eminence.wav" },
  { id: 2, name: "British cab", file: "celestion.wav" },
  { id: 3, name: "Closed 4x12 cab", file: "mesa.wav" },
];

export const BUILTIN_MODELS: BuiltinModel[] = [
  { id: -1, name: "Glassy clean", file: "jc.nam", cab: 1 },
  { id: -2, name: "Warm clean", file: "deluxe-a2.nam", cab: 1 },
  { id: -3, name: "Chimey crunch", file: "ac10.nam", cab: 2 },
  { id: -4, name: "Rock crunch", file: "jcm.nam", cab: 2 },
  { id: -5, name: "Smooth overdrive", file: "dumble.nam", cab: 2 },
  { id: -6, name: "High gain", file: "5153.nam", cab: 3 },
];

/** The value of the `cab` parameter that means "the cab the model names" (none for a model a person added). */
export const CAB_MATCHED = -1;

export const builtinModel = (id: number): BuiltinModel | undefined => BUILTIN_MODELS.find((m) => m.id === id);
export const builtinCab = (id: number): BuiltinCab | undefined => BUILTIN_CABS.find((c) => c.id === id);

export const modelUrl = (m: BuiltinModel) => `/nam/models/${m.file}`;
export const cabUrl = (c: BuiltinCab) => `/nam/irs/${c.file}`;

/** The cab to play through: the one chosen, or with "Matched to the amp" the model's own (none for a model a person added). */
export function resolveCab(cabParam: number, modelId: number): BuiltinCab | null {
  const id = Math.round(cabParam);
  if (id === CAB_MATCHED) return builtinCab(builtinModel(modelId)?.cab ?? 0) ?? null;
  return builtinCab(id) ?? null;
}
