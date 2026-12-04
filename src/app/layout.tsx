import type { Metadata } from "next";
import "./globals.css";
import NoControlFocus from "@/components/NoControlFocus";
import NoSpaceScroll from "@/components/NoSpaceScroll";
import { THEME_BOOT } from "@/components/ThemeSwitcher";
import { SETTINGS_BOOT, Toasts } from "@/components/ui";

export const metadata: Metadata = {
  title: "attunr looper",
  description: "A multitrack audio looper that runs in the browser.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" data-theme="plain" data-tone="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_BOOT }} />
        <script dangerouslySetInnerHTML={{ __html: SETTINGS_BOOT }} />
      </head>
      <body className="antialiased">
        <NoControlFocus />
        <NoSpaceScroll />
        {children}
        <Toasts />
      </body>
    </html>
  );
}
