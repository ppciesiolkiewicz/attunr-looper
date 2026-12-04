# NAM amp models

Runs Neural Amp Modeler `.nam` files on the guitar signal as a looper effect ("Amp model (NAM)"). Code: `src/features/nam/`.

## Supported
WaveNet (A1 and A2 features), LSTM, SlimmableContainer. ConvNet, Linear and slimmable WaveNet are refused with a message when the file is added.

## How it runs
- An AudioWorklet (`workletSource.ts`) with WebAssembly SIMD kernels (`wasm/kernels.c`, built by `wasm/build.sh` into `kernelsWasm.ts`); a JS fallback exists.
- The model's rate differs from the context's: a streaming windowed-sinc resampler (16 samples of latency).
- Silent while the model warms up; passthrough with no model.
- Parameters: model id, input/output dB, gate dB (-90 off), level match (-18 dB target from the file's loudness, unverified; a file without a loudness, such as older community captures, is measured when read: a test chord through the model, brought to the trainer's scale, `measureLoudness` in `info.ts`), size, mix.

## Built-in models and cabs
- Six amp captures and three cabinet impulse responses ship in `public/nam/` (TONE3000, MIT; `public/nam/LICENSE-TONE3000.txt` sits beside them and is served with them). Listed in `builtins.ts`: names say how the amp sounds (Glassy clean, Warm clean, Chimey crunch, Rock crunch, Smooth overdrive, High gain), never a maker's name.
- They have negative ids (a person's own models count up from 1), are listed first in the picker under "Built in", and are fetched from `/nam/models/` only when chosen, then kept in memory.
- The captures are of the amp alone, so the effect has a `cab` parameter: "Matched to the amp" (-1, the default) plays a built-in model through the cab it names and a person's own model through none; 0 is None; 1 to 3 pick a cab (Open-back, British, Closed 4x12). The cab is a ConvolverNode after the model; its impulse response is fetched and decoded once per audio context (`cabs.ts`).
- The looper's guitar rig (`GUITAR_AMPS`) is these six amps, found by name, so a new rig sounds right with no files added. Rigs made before keep their old amp buses, which look for files the person adds.

## Library
Models are stored in IndexedDB `musickit-nam` on this device. When a file is added it is validated by building it, then benchmarked; the picker shows the speed (under 4x real time warns, under 2x is too heavy).

## Verified
Output matches the NeuralAmpModelerCore renderer to about 1e-6 on its example models (fixtures in `fixtures/`, MIT licence file included), A2 included. Not verified in a real browser: worklet loading, WASM inside the worklet, audio quality, latency. Speeds were measured in Node, not on a user device. With mix under 100% and resampling, the dry path is not delayed, so it may comb-filter.

## Tests
`npx tsx --test src/features/nam/*.test.ts`
