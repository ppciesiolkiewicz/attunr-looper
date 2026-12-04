/** `target` is a `data-tour` attribute value. */
export type TourStep = {
  target: string;
  title: string;
  text: string;
};

/** Steps whose target is on the page, in order. */
export function visibleSteps(
  steps: TourStep[],
  present: (target: string) => boolean,
): TourStep[] {
  return steps.filter(
    (s) => present(s.target),
  );
}

export function seenKey(pageId: string): string {
  return `musickit.tour.${pageId}`;
}

export function parseSeen(raw: string | null): boolean {
  return raw === "1";
}
