NAM amp models. DSP is verified against NeuralAmpModelerCore (`fixtures/reference.json`); keep `dsp.test.ts` passing and regenerate `kernelsWasm.ts` with `wasm/build.sh` after any change to `kernels.c`. Never open the microphone here. The looper and the instruments must not import this feature: wiring is in `src/components/namWiring.ts` (called by `LooperApp.tsx`). See `spec/nam.md`.

- Built-in models and cabs: `builtins.ts`, files in `public/nam/` with the TONE3000 MIT licence beside them (keep it there). Name them by how they sound, never by the amp's maker or model (trademarks). The guitar rig's `GUITAR_AMPS` uses the same names; `builtins.test.ts` holds them together. The looper loads only these and .nam files from the player's device.

