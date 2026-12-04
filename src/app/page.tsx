import type { Metadata } from "next";
import LooperApp from "@/components/looper/LooperApp";
import { LOOPER_URL } from "@/lib/site";

const TITLE = "attunr looper";
const DESCRIPTION = "Record, loop and stack audio takes in your browser. Connect an audio interface, add effects, drums and a bass line.";

/** The share preview (Reddit, X, Slack, Discord) takes its picture from opengraph-image.png and twitter-image.png beside this file. */
export const metadata: Metadata = {
  metadataBase: new URL(LOOPER_URL),
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: TITLE, title: TITLE, description: DESCRIPTION, locale: "en_AU" },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION },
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
