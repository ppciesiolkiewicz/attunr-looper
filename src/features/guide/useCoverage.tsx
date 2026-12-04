"use client";

import type { ReactNode } from "react";
import type { Level } from "./levels";

/*
 * In the full app this registers, in development, which levels, tour steps and hints a page uses. The standalone
 * looper has no coverage report, so these do nothing.
 */
type Scope = { kind: "page" | "tool"; id: string };
type Part = { levels?: Level[]; tourSteps?: number; hints?: number };

export function CoverageTool({ children }: { type: string; children: ReactNode }) {
  return <>{children}</>;
}

export function useCoverage(_part: Part, _scope?: Scope): void {
  void _part;
  void _scope;
}
