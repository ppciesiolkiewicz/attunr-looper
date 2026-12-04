"use client";

import Icon, { type IconName } from "../Icon";
import { ATTUNR_URL, REPO_URL } from "@/lib/site";

const POINTS: { icon: IconName; title: string; text: string; tone: string }[] = [
  { icon: "plug", title: "Plug in anything", text: "A guitar, a mic or a keyboard, through any audio interface. Each gets its own input.", tone: "bg-sky-400/15 text-sky-300" },
  { icon: "repeat", title: "Loops on the beat", text: "Your first take sets the length. Every loop after it starts and stops on the bar.", tone: "bg-emerald-400/15 text-emerald-300" },
  { icon: "audio-lines", title: "Amps and effects", text: "Six amp models, reverb, delay and more, plus drums, a bass line and a drone to play over.", tone: "bg-violet-400/15 text-violet-300" },
];

/**
 * What a person sees before the audio starts (browsers need a click or a key press first): what the looper is, what it does,
 * that nothing leaves the computer, and the button that starts it. Any click or key press on the page starts it too.
 */
export default function StartScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="fixed inset-0 z-[1500] overflow-y-auto bg-slate-950">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60rem_30rem_at_50%_-10%,rgb(56_189_248/0.18),transparent),radial-gradient(40rem_24rem_at_90%_110%,rgb(139_92_246/0.12),transparent)]" />
      <main className="relative mx-auto flex min-h-full max-w-3xl flex-col items-center justify-center gap-10 px-4 py-12 text-center sm:px-6">
        <header className="flex flex-col items-center gap-5">
          <div className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-sky-400 to-violet-500 text-slate-950 shadow-lg shadow-sky-500/20"><Icon name="repeat" size={20} /></span>
            <span className="text-lg font-semibold tracking-tight text-slate-100">attunr looper</span>
            <span className="rounded-full border border-sky-400/40 bg-sky-400/10 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-sky-300">Beta</span>
          </div>
          <h2 className="max-w-2xl text-balance text-3xl font-semibold leading-tight tracking-tight text-slate-50 sm:text-4xl">Record a loop. Play over it. Stack another.</h2>
          <p className="max-w-lg text-base text-slate-300">A multitrack looper that runs in your browser. Plug in, record a take and build a song on top of it, layer by layer.</p>
        </header>

        <ul className="grid w-full gap-3 text-left sm:grid-cols-3">
          {POINTS.map((p) => (
            <li key={p.title} className="flex flex-col gap-2 rounded-xl border border-slate-800 bg-slate-900/60 p-4">
              <span className={`grid h-8 w-8 place-items-center rounded-lg ${p.tone}`}><Icon name={p.icon} size={16} /></span>
              <h3 className="text-sm font-semibold text-slate-100">{p.title}</h3>
              <p className="text-xs leading-relaxed text-slate-400">{p.text}</p>
            </li>
          ))}
        </ul>

        <div className="flex flex-col items-center gap-3">
          <button type="button" autoFocus className="flex items-center gap-2.5 rounded-full bg-sky-500 px-7 py-3.5 text-base font-semibold text-slate-950 shadow-lg shadow-sky-500/25 transition hover:bg-sky-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300" onClick={onStart}>
            <Icon name="play" fill />
            Start the looper
          </button>
          <p className="text-xs text-slate-400">or press any key</p>
        </div>

        <p className="flex max-w-md items-start gap-2 text-left text-xs leading-relaxed text-slate-400">
          <Icon name="lock" size={14} className="mt-0.5 shrink-0 text-slate-500" />
          <span>Nothing is uploaded: your loops and settings stay on this computer. The browser asks for the microphone only when you add an input. Works best in Chrome or Edge.</span>
        </p>

        <footer className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-500">
          <span>Free and open source (MIT)</span>
          <a href={REPO_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-slate-400 underline-offset-4 hover:text-slate-200 hover:underline">Source on GitHub<Icon name="external-link" size={11} /></a>
          <a href={ATTUNR_URL} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-slate-400 underline-offset-4 hover:text-slate-200 hover:underline">Made by attunr<Icon name="external-link" size={11} /></a>
        </footer>
      </main>
    </div>
  );
}
