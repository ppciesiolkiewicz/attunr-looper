import type { Metadata } from "next";
import LooperApp from "@/components/looper/LooperApp";
import { LOOPER_URL } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(LOOPER_URL),
  title: "attunr looper",
  description: "Record, loop and stack audio takes in your browser. Connect an audio interface, add effects, drums and a bass line.",
  alternates: { canonical: "/" },
};

export default function LooperPage() {
  return (
    <div className="app-bg min-h-screen text-slate-200">
      <div className="flex w-full flex-col px-3 py-2 sm:px-5 sm:py-3">
        <h1 className="sr-only">attunr looper</h1>
        <main>
          <LooperApp />
        </main>
      </div>
    </div>
  );
}
