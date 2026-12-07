/* Line icons: 24px grid, 1.75 stroke, round caps, one amber accent each. */
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

function Base({ children, ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="28"
      height="28"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

const SUN = "var(--sun)";

export function PeopleIcon(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="8.5" cy="8" r="3" />
      <path d="M3 19c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
      <circle cx="16.5" cy="9" r="2.4" stroke={SUN} />
      <path d="M15.2 14.3c2.6-.4 4.9 1.1 5.6 4.2" stroke={SUN} />
    </Base>
  );
}

export function NoteKeptIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M6 3.5h8.5L19 8v12.5H6z" />
      <path d="M14.5 3.5V8H19" />
      <path d="M9 12.5h6M9 15.5h4" />
      <circle cx="18.5" cy="18.5" r="3.2" fill="var(--daylight)" stroke={SUN} />
      <path d="m17.2 18.5 1 1 1.6-1.8" stroke={SUN} />
    </Base>
  );
}

export function ExportIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 3.5v11" />
      <path d="m7.5 10 4.5 4.5 4.5-4.5" />
      <path d="M4.5 16.5v3h15v-3" />
      <circle cx="12" cy="3.5" r="0.9" fill={SUN} stroke={SUN} />
    </Base>
  );
}

export function SeedlingIcon(props: IconProps) {
  return (
    <Base {...props}>
      <path d="M12 20.5v-8" />
      <path d="M12 13c0-3.6-2.6-6-6.5-6 0 3.6 2.6 6 6.5 6z" />
      <path d="M12 11.5c0-3.4 2.4-5.8 6.5-5.8 0 3.4-2.4 5.8-6.5 5.8z" stroke={SUN} />
      <path d="M7 20.5h10" />
    </Base>
  );
}

export function TogetherIcon(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="9" cy="12" r="6" />
      <circle cx="15" cy="12" r="6" stroke={SUN} />
    </Base>
  );
}

export function CompassIcon(props: IconProps) {
  return (
    <Base {...props}>
      <circle cx="12" cy="12" r="8.5" />
      <path d="m14.8 9.2-1.6 4-4 1.6 1.6-4z" stroke={SUN} />
    </Base>
  );
}

export function ExternalIcon(props: IconProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      width="14"
      height="14"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M6 3.5H3.5v9h9V10" />
      <path d="M9 3h4v4M13 3 7.5 8.5" />
    </svg>
  );
}
