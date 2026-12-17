/**
 * VYRON line icon system. 24×24 grid, 1.5px stroke, square-ish geometry.
 * Every icon is decorative by default (aria-hidden); pass `title` to expose it.
 */
const paths = {
  automation: "M4 12h4l2-5 4 10 2-5h4M4 5v2M20 17v2",
  agent: "M12 3l7.5 4.3v8.6L12 20.2l-7.5-4.3V7.3L12 3zM12 8.5v3.5l3 1.8M12 12l-3 1.8",
  document: "M6 3h8l4 4v14H6V3zM14 3v4h4M9 12h6M9 15.5h6M9 9h2",
  email: "M3.5 6h17v12h-17V6zM3.5 6.5l8.5 6.5 8.5-6.5",
  extract: "M4 4h6v6H4V4zM14 14h6v6h-6v-6zM10 7h4.5A2.5 2.5 0 0117 9.5V14M7 10v4.5A2.5 2.5 0 009.5 17H14",
  report: "M5 3h14v18H5V3zM9 16v-3M12 16V9M15 16v-5",
  chart: "M4 20h16M6 16l4-5 3 3 5-7M18 7h-3M18 7v3",
  shield: "M12 3l7 3v5.5c0 4.5-3 7.8-7 9.5-4-1.7-7-5-7-9.5V6l7-3zM9 12l2 2 4-4",
  link: "M10 14l4-4M8.5 11.5l-2 2a3 3 0 004.2 4.2l2-2M15.5 12.5l2-2a3 3 0 00-4.2-4.2l-2 2",
  history: "M4 12a8 8 0 102.3-5.6M4 4v3.5h3.5M12 8v4.5l3 1.5",
  check: "M5 12.5l4.5 4.5L19 7.5",
  search: "M10.5 17a6.5 6.5 0 100-13 6.5 6.5 0 000 13zM15.5 15.5L20 20",
  layers: "M12 3l9 5-9 5-9-5 9-5zM3 12.5l9 5 9-5M3 16.5l9 5 9-5",
  workflow: "M3 5h6v5H3V5zM15 14h6v5h-6v-5zM9 7.5h4a2 2 0 012 2V14M3 15h6",
  building: "M4 21V5l8-2v18M12 8h8v13M7 8h2M7 12h2M7 16h2M15 12h2M15 16h2M2 21h20",
  briefcase: "M3 8h18v12H3V8zM8.5 8V5h7v3M3 13h18M11 13v2h2v-2",
  agency: "M4 6h16v10H4V6zM9 20h6M12 16v4M8 11l2.5-2.5L13 11l3-3",
  launch: "M12 21v-6M8 15h8M12 3c3 2.5 4.5 6 4 10H8c-.5-4 1-7.5 4-10zM12 8.5v1",
  gauge: "M4 17a8 8 0 1116 0M12 17l4-5M7 17h.01M17 17h.01",
  knowledge: "M4 5.5A2.5 2.5 0 016.5 3H20v15H6.5A2.5 2.5 0 004 20.5v-15zM4 20.5A2.5 2.5 0 016.5 23H20M9 8h6M9 11.5h4",
  compare: "M4 4h7v16H4V4zM13 4h7v16h-7V4zM6.5 9h2M15.5 9h2M6.5 13h2M15.5 13h2",
  schedule: "M4 5h16v15H4V5zM4 9.5h16M8.5 3v4M15.5 3v4M8 14h3v3H8z",
  integration: "M8 3v4M16 3v4M6 7h12v4a6 6 0 01-12 0V7zM12 17v4",
  approval: "M9 11a3.5 3.5 0 100-7 3.5 3.5 0 000 7zM3 20c.7-3.4 3-5.5 6-5.5 1.3 0 2.4.3 3.3 1M14.5 18l2 2 4-4.5",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14",
  data: "M12 8c4.4 0 8-1.3 8-3s-3.6-3-8-3-8 1.3-8 3 3.6 3 8 3zM4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  tag: "M3 3h8l10 10-8 8L3 11V3zM7.5 7.5h.01",
  sparkle: "M12 3v5M12 16v5M3 12h5M16 12h5M6 6l2.5 2.5M15.5 15.5L18 18M18 6l-2.5 2.5M8.5 15.5L6 18",
  lock: "M5 11h14v10H5V11zM8 11V7.5a4 4 0 018 0V11M12 15v2",
  target: "M12 21a9 9 0 100-18 9 9 0 000 18zM12 16a4 4 0 100-8 4 4 0 000 8zM12 12h.01",
  eye: "M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12zM12 15a3 3 0 100-6 3 3 0 000 6z",
  scale: "M12 3v18M5 21h14M4 8h16M4 8l-2.5 6a3 3 0 005 0L4 8zM20 8l-2.5 6a3 3 0 005 0L20 8z",
  pulse: "M3 12h4l2.5-6 5 12 2.5-6h4",
} as const;

export type IconName = keyof typeof paths;

export function Icon({ name, className = "h-5 w-5", title }: { name: IconName; className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      <path d={paths[name]} />
    </svg>
  );
}
