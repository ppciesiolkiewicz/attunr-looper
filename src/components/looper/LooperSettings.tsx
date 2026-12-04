"use client";

import { useEffect, useState, type ReactNode } from "react";
import LevelMeter from "./LevelMeter";
import MasterControls from "./MasterOutput";
import type { LooperEngine, LooperSnapshot } from "@/lib/looper/engine";
import { getMidiInputs, onMidiDevicesChanged, requestMidiAccess, setMidiInputFilter } from "@/features/sound/keyboard/midi";
import { Slider, Modal, btn, Select } from "@/components/ui";
import Icon, { type IconName } from "../Icon";
const MIDI_KEY = "musickit.looper.midi";

/** Each section has its own colour, so the eye finds it again: a tinted card, a coloured icon chip and a coloured top edge. */
const TONES = {
  sky: { card: "border-sky-400/25 bg-sky-400/[0.06]", chip: "bg-sky-400/15 text-sky-300", edge: "bg-sky-400/70" },
  emerald: { card: "border-emerald-400/25 bg-emerald-400/[0.06]", chip: "bg-emerald-400/15 text-emerald-300", edge: "bg-emerald-400/70" },
  violet: { card: "border-violet-400/25 bg-violet-400/[0.06]", chip: "bg-violet-400/15 text-violet-300", edge: "bg-violet-400/70" },
  amber: { card: "border-amber-400/25 bg-amber-400/[0.06]", chip: "bg-amber-400/15 text-amber-300", edge: "bg-amber-400/70" },
  rose: { card: "border-rose-400/25 bg-rose-400/[0.06]", chip: "bg-rose-400/15 text-rose-300", edge: "bg-rose-400/70" },
} as const;

function Group({ title, icon, tone, wide = false, children }: { title: string; icon: IconName; tone: keyof typeof TONES; wide?: boolean; children: ReactNode }) {
  const t = TONES[tone];
  return (
    <section className={`relative flex flex-col gap-3 overflow-hidden rounded-xl border p-4 ${t.card} ${wide ? "sm:col-span-2" : ""}`}>
      <span aria-hidden className={`absolute inset-x-0 top-0 h-0.5 ${t.edge}`} />
      <h3 className="flex items-center gap-2.5 text-sm font-semibold text-slate-100">
        <span className={`grid h-7 w-7 place-items-center rounded-lg ${t.chip}`}><Icon name={icon} size={15} /></span>
        {title}
      </h3>
      {children}
    </section>
  );
}

/** Everything about where sound comes from: audio interface, piano, MIDI keyboard and timing. */
export default function LooperSettings({ engine, snap, getLevel, onClose }: { engine: LooperEngine; snap: LooperSnapshot; getLevel: () => number; onClose: () => void }) {
  const ready = snap.status === "ready";
  return (
    <Modal title={<span className="flex items-center gap-2"><Icon name="settings" size={16} className="text-sky-300" />Looper settings</span>} onClose={onClose} large>
      <div className="grid gap-3 sm:grid-cols-2">
        {!ready && <p className="rounded-lg border border-dashed border-slate-700 p-2.5 text-xs text-slate-400 sm:col-span-2">The audio engine is starting. Settings apply once it is running.</p>}

        <Group title="Inputs" icon="mic" tone="sky">
          <p className="text-xs text-slate-400">Add, remove, mute and solo inputs, and choose the audio interface, in the mixer on the looper page. Each input has its own channel choice, gain and level.</p>
        </Group>

        <Group title="Level" icon="activity" tone="emerald">
          <LevelMeter getLevel={getLevel} />
          <p className="text-xs text-slate-500">Shows what is about to be recorded, from every source that is switched on.</p>
        </Group>

        <Group title="Output (master bus)" icon="volume-2" tone="violet" wide>
          <div className="flex flex-wrap items-center gap-2">
            <MasterControls engine={engine} snap={snap} />
          </div>
          <label className="flex items-center gap-2 text-xs text-slate-400">
            Play through
            <Select
              size="sm"
              className="flex-1"
              value={snap.outputId}
              disabled={!snap.canChooseOutput || !ready}
              onChange={(id) => void engine.setOutputDevice(id)}
              aria-label="Audio output device"
              options={[{ value: "", label: "System default" }, ...snap.outputs.filter((o) => o.id).map((o) => ({ value: o.id, label: o.label }))]}
            />
          </label>
          {snap.outputChannels > 2 && (
            <label className="flex items-center gap-2 text-xs text-slate-400">
              Output channels
              <Select
                size="sm"
                value={snap.outputPair}
                onChange={(pair) => engine.setOutputPair(pair)}
                aria-label="Pair of output channels"
                options={Array.from({ length: Math.floor(snap.outputChannels / 2) }, (_, i) => ({ value: i, label: `${i * 2 + 1} and ${i * 2 + 2}${i === 0 ? " (main)" : ""}` }))}
              />
            </label>
          )}
          {ready && !snap.canChooseOutput && <p className="text-xs text-amber-300">This browser cannot choose the output. Use Chrome or Edge, or set the interface as the system output.</p>}
          <p className="text-xs text-slate-500">The global output is the master bus: this is the same volume and effect chain as the Master row in the mixer.</p>
        </Group>

        <MidiGroup />

        <Group title="Timing" icon="metronome" tone="rose">
          <label className="flex flex-col gap-1.5 text-xs text-slate-400">
            Quantise recordings
            <Select
              size="sm"
              value={snap.metronome.quantise}
              onChange={(quantise) => engine.do({ type: "metronome.set", patch: { quantise } })}
              aria-label="Quantise recordings to the metronome"
              options={[
                { value: "bar" as const, label: "start and stop on whole bars" },
                { value: "beat" as const, label: "start and stop on whole beats" },
                { value: "off" as const, label: "off: start and stop when pressed" },
              ]}
            />
          </label>
          <label className="flex items-center gap-2 text-xs text-slate-400">
            Latency fix
            <Slider min={0} max={250} step={1} value={snap.latencyMs} onChange={(v) => engine.setLatencyMs(v)} className="flex-1" aria-label="Latency compensation in milliseconds" />
            <span className="w-14 tabular-nums">{snap.latencyMs} ms</span>
          </label>
          <p className="text-xs text-slate-500">Applies to microphones and audio interfaces, not to the keyboard. If new takes sound late against the loop, raise it until they line up.</p>
        </Group>
      </div>
    </Modal>
  );
}

/** Connect a MIDI keyboard and choose which one plays the piano. */
function MidiGroup() {
  const [status, setStatus] = useState<"off" | "connecting" | "on" | "error">("off");
  const [error, setError] = useState<string | null>(null);
  const [inputs, setInputs] = useState<{ id: string; name: string }[]>([]);
  const [selected, setSelected] = useState("");

  const refresh = () => setInputs(getMidiInputs().map((i) => ({ id: i.id, name: i.name ?? "MIDI input" })));

  const connect = async () => {
    setStatus("connecting");
    setError(null);
    const r = await requestMidiAccess();
    if (!r.success) {
      setStatus("error");
      setError(r.error ?? "Could not open MIDI.");
      return;
    }
    setStatus("on");
    refresh();
  };

  useEffect(() => {
    let saved = "";
    try {
      saved = window.localStorage.getItem(MIDI_KEY) ?? "";
    } catch {
      /* ignore */
    }
    setSelected(saved);
    setMidiInputFilter(saved || null);
    const off = onMidiDevicesChanged(refresh);
    if (getMidiInputs().length) {
      setStatus("on");
      refresh();
    }
    return off;
  }, []);

  const choose = (id: string) => {
    setSelected(id);
    setMidiInputFilter(id || null);
    try {
      window.localStorage.setItem(MIDI_KEY, id);
    } catch {
      /* ignore */
    }
  };

  return (
    <Group title="MIDI keyboard" icon="piano" tone="amber">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className={btn} onClick={() => void connect()} disabled={status === "connecting"}>
          {status === "connecting" ? "Connecting…" : status === "on" ? "Reconnect" : "Connect MIDI"}
        </button>
        <span className="text-xs text-slate-400">
          {status === "on" ? `${inputs.length} device${inputs.length === 1 ? "" : "s"} found` : status === "error" ? "" : "Not connected"}
        </span>
      </div>
      {error && <p role="alert" className="text-xs text-rose-300">{error}</p>}
      {status === "on" && (
        <label className="flex flex-col gap-1 text-xs text-slate-400">
          Play the piano from
          <Select size="lg" value={selected} onChange={choose} aria-label="MIDI device" options={[{ value: "", label: "All MIDI devices" }, ...inputs.map((i) => ({ value: i.id, label: i.name }))]} />
        </label>
      )}
      <p className="text-xs text-slate-500">A MIDI keyboard or the MIDI port of your interface plays the on-screen piano, and the piano can be recorded into the loop. MIDI carries notes, not sound, so the sound you hear and record comes from the piano voice. Works in Chrome and Edge.</p>
    </Group>
  );
}
