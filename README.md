# attunr looper

A multitrack audio looper that runs in the browser. Plug in a guitar or a mic (any audio interface works), record a loop, stack more on top, and play along with drums, a bass line or a drone. It is the looper from [attunr](https://attunr.app), taken out to stand on its own.

Everything happens on your computer: nothing is uploaded, and your setup is kept in the browser's local storage.

## What it does

- **Inputs**: audio interfaces, USB and built-in mics (per channel, mono or stereo), plus built-in instruments played from the computer keyboard or a MIDI controller (piano, scale piano, soundboard), sounding as a sampled piano or an oscillator.
- **Loops**: the first take sets the length; later loops are 1, 2, 4, 8 or 16 times it. Starting and stopping always lands on the beat or the bar. Loops can be shifted, faded and reversed without changing their length.
- **Groups and buses**: loops sit in coloured groups on a stage, and each group plays through its own bus with effects. A guitar input comes with a rig of amps to switch between, or send to several at once.
- **Effects**: reverb, delay, filter, drive, modulation and compression on inputs and buses, pre- or post-fader, including [Neural Amp Modeler](https://www.neuralampmodeler.com) amps: six amp models and three speaker cabs come with it (from glassy clean to high gain), and you can load your own `.nam` files.
- **Sequencers**: step drum machines, a bass synth and a drone, all on the same beat grid as the loops.
- **Metronome and tuner**: a count-in and click that never reach the recording, and a tuner widget on any input.
- **Undo, history and macros**: every change is an action, so it can be undone, listed and recorded as a macro.
- **Views**: Simple, Standard and Advanced show more controls as you need them, and a free canvas lays out the blocks however you like.

## Running it

Node 22 or newer.

```
npm install
npm run dev
```

Then open http://localhost:3000. Chrome or Edge work best (multichannel audio interfaces, output device choice). The browser asks for the microphone only when you add an input or press "Detect devices".

Other scripts:

```
npm test            # unit tests (node:test via tsx)
npm run typecheck   # tsc
npm run lint        # eslint
npm run build       # production build
```

## Where things live

| Path | What |
| --- | --- |
| `src/lib/looper/` | The engine: transport, recorder worklet, mixer, buses, patch routing, actions and history. No React. |
| `src/components/looper/` | The looper's UI. `LooperApp.tsx` wires the engine to the page. |
| `src/features/instruments/` | Drone, step sequencers and the effects shared with the looper. |
| `src/features/sound/` | Audio context, devices, sampled instruments and the on-screen keyboards. |
| `src/features/tuner/` | Pitch detection (autocorrelation and the CREPE model) and the tuner meter. |
| `src/features/nam/` | Neural Amp Modeler DSP in an AudioWorklet (WASM kernels in `wasm/`). |
| `src/features/widgets/` | The free canvas board. |
| `src/features/guide/` | The Simple / Standard / Advanced views and the page tour. |
| `src/components/ui/` | The design system. |
| `spec/` | Behaviour specs for the looper, its actions and the patch routing. |

The rules each part keeps are in the `CLAUDE.md` files next to the code (`src/lib/looper/CLAUDE.md` is the main one).

## Third-party assets

- The piano samples in `public/instruments/PIANO` come from [tonejs-instruments](https://github.com/nbrosowsky/tonejs-instruments) (CC BY 3.0).
- The pitch model in `public/models/crepe` is [CREPE](https://github.com/marl/crepe) (MIT), Kim et al. 2018.
- The amp models and cab impulse responses in `public/nam` are by [TONE3000](https://www.tone3000.com), under their own MIT licence: `public/nam/LICENSE-TONE3000.txt`.
- The NAM DSP is checked against [NeuralAmpModelerCore](https://github.com/sdatkinson/NeuralAmpModelerCore) (MIT); its licence and test models are in `src/features/nam/fixtures`.

## Licence

MIT, see [LICENSE](LICENSE).
