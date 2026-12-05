import type { TourStep } from "../tour";

/**
 * The looper page tour, in the order the page reads. A step whose target isn't on the page is skipped:
 * the Mixer step shows only in the Stacked view.
 */
export const LOOPER_TOUR: TourStep[] = [
  {
    target: "looper-stage",
    title: "Your loops",
    text: "Click an empty circle to record a loop, and click it again to end the first take. The loop then keeps playing in time.",
  },
  {
    target: "looper-loop-controls",
    title: "Play and clear",
    text: "The Play button starts every loop and sequencer together, and stops them all. The bin button clears every loop. The bar beside them shows where you are in the loop.",
  },
  {
    target: "looper-metronome",
    title: "The beat",
    text: "Press play to start the metronome any time. Set the tempo here, and use the bell to silence the click.",
  },
  {
    target: "looper-mixer",
    title: "The mixer",
    text: "Each input has a strip with its level. M mutes it, S plays it alone, and the headphones button lets you hear it while it records. Buses and master holds the groups and the master volume.",
  },
  {
    target: "looper-add",
    title: "Add more",
    text: "The round + button adds loops, groups and inputs, a drum sequencer, a drone that holds one note, or a tuner.",
  },
  {
    target: "looper-history",
    title: "Undo",
    text: "The arrows undo and redo your last change. Ctrl+Z works too. History lists every change: click one to go back to just after it.",
  },
  {
    target: "looper-macros",
    title: "Macros",
    text: "Macros records the changes you make, so one click plays them back. It can also copy a prompt that lets an AI write a macro for you.",
  },
  {
    target: "looper-new",
    title: "New project",
    text: "Clears the loops, inputs and effects so you can start again. Your settings and macros stay.",
  },
  {
    target: "looper-settings",
    title: "Settings",
    text: "Your inputs and output, the timing and a MIDI keyboard are set up here.",
  },
  {
    target: "looper-view",
    title: "Two views",
    text: "Canvas lets you drag the blocks around and shows the connections as wires. Stacked puts everything on one page, top to bottom.",
  },
];
