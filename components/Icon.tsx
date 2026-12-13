/** Line icons from the user-flow canvas, drawn on a 24x24 grid. */
const PATHS = {
  scan: "M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M7 12h10",
  unreadable: "M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M12 8v5M12 16h.01",
  photo: "M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM9 8.4a1.6 1.6 0 1 0 0 3.2a1.6 1.6 0 1 0 0-3.2M21 16l-5-5-8 8",
  keyboard: "M5 7h14a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM7 11h.01M11 11h.01M15 11h.01M7 14h10",
  home: "M4 11l8-7 8 7v9H4zM10 20v-6h4v6",
  shop: "M4 10l1.5-5h13L20 10M4 10h16v9H4zM9 19v-5h6v5",
  report: "M5 21V4M5 4h11l-2 4 2 4H5",
  privacy: "M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z",
  ministry: "M4 21h16M6 21V9l6-5 6 5v12M10 21v-5h4v5",
  answer: "M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16M8.5 12.5l2.5 2.5 4.5-5",
  pack: "M8 3h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
  verified: "M5 12.5l4.5 4.5L19 7.5",
  caution: "M12 7v6M12 17h.01",
  avoid: "M7 7l10 10M17 7L7 17",
} as const;

export type IconName = keyof typeof PATHS;

export const Icon = ({ name, size, stroke = 1.8 }: { name: IconName; size: number; stroke?: number }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d={PATHS[name]} />
  </svg>
);
