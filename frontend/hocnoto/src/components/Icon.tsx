import type { ReactNode } from "react";

export type IconName =
  | "mark"
  | "plus"
  | "clock"
  | "library"
  | "search"
  | "menu"
  | "panel"
  | "trash"
  | "youtube"
  | "external"
  | "close"
  | "file"
  | "loader"
  | "link";

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
}

const drawings: Record<IconName, ReactNode> = {
  mark: (
    <>
      <path d="M5 5.5h8.5a3 3 0 0 1 3 3V19H8a3 3 0 0 1-3-3V5.5Z" />
      <path d="M19 5.5h-2.5v13.5H16a3 3 0 0 0 3-3V5.5Z" />
      <path d="M8 9h5.5M8 12.5h5.5" />
    </>
  ),
  plus: <path d="M12 5v14M5 12h14" />,
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7v5l3.5 2" />
    </>
  ),
  library: (
    <>
      <path d="M4.5 5.5A2.5 2.5 0 0 1 7 3h12.5v17H7a2.5 2.5 0 0 1-2.5-2.5v-12Z" />
      <path d="M4.5 5.5v12M8.5 7h7M8.5 10.5h7" />
    </>
  ),
  search: (
    <>
      <circle cx="10.8" cy="10.8" r="6.3" />
      <path d="m15.5 15.5 4.2 4.2" />
    </>
  ),
  menu: (
    <>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </>
  ),
  panel: (
    <>
      <rect x="3.5" y="4" width="17" height="16" rx="2" />
      <path d="M9 4v16" />
    </>
  ),
  trash: (
    <>
      <path d="M4.5 7h15M9 7V4.5h6V7m3 0-.8 13H6.8L6 7m3.5 3.5v5.5m5-5.5v5.5" />
    </>
  ),
  youtube: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="3.5" />
      <path d="m10 9 5 3-5 3V9Z" fill="currentColor" stroke="none" />
    </>
  ),
  external: (
    <>
      <path d="M13 5h6v6M19 5l-9 9" />
      <path d="M18 13v5a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" />
    </>
  ),
  close: <path d="m6 6 12 12M18 6 6 18" />,
  file: (
    <>
      <path d="M6 3.5h8l4 4V20a.5.5 0 0 1-.5.5h-11A.5.5 0 0 1 6 20V3.5Z" />
      <path d="M14 3.5v4h4M9 12h6M9 15.5h6" />
    </>
  ),
  loader: (
    <>
      <path d="M20 12a8 8 0 1 1-2.34-5.66" />
      <path d="M20 4v5h-5" />
    </>
  ),
  link: (
    <>
      <path d="M10 13.5a4 4 0 0 0 5.66 0l2.5-2.5a4 4 0 0 0-5.66-5.66l-1.4 1.4" />
      <path d="M14 10.5a4 4 0 0 0-5.66 0l-2.5 2.5a4 4 0 0 0 5.66 5.66l1.4-1.4" />
    </>
  ),
};

export function Icon({ name, size = 18, className }: IconProps) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {drawings[name]}
    </svg>
  );
}
