import type { Metadata } from "next";
import LooperApp from "@/components/looper/LooperApp";
import { GuideProvider } from "@/features/guide/Tier";

export const metadata: Metadata = {
  title: "attunr looper",
  description: "Record, loop and stack audio takes in your browser. Connect an audio interface, add effects, drums and a bass line.",
};

export default function LooperPage() {
  return (
    <div className="app-bg min-h-screen text-slate-200">
      <div className="flex w-full flex-col px-3 py-2 sm:px-5 sm:py-3">
        <h1 className="sr-only">Looper</h1>
        <main>
          <GuideProvider pageId="looper">
            <LooperApp />
          </GuideProvider>
        </main>
      </div>
    </div>
  );
}
