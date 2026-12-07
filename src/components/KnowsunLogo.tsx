/* Knowsun mark: sun rays around a "K". Same geometry as public/favicon.svg. */
export default function KnowsunLogo({ size = 28 }: { size?: number }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width={size} height={size} aria-hidden="true">
      <rect width="32" height="32" rx="6" fill="#0C1B3A" />
      <g stroke="#1E8FFF" strokeLinecap="round">
        <line x1="16" y1="3.5" x2="16" y2="1" strokeWidth="2" />
        <line x1="22.8" y1="9.2" x2="24.7" y2="7.3" strokeWidth="1.8" />
        <line x1="25.5" y1="16" x2="28" y2="16" strokeWidth="2" />
        <line x1="22.8" y1="22.8" x2="24.7" y2="24.7" strokeWidth="1.8" />
        <line x1="16" y1="25.5" x2="16" y2="28" strokeWidth="2" />
        <line x1="9.2" y1="22.8" x2="7.3" y2="24.7" strokeWidth="1.8" />
        <line x1="6.5" y1="16" x2="4" y2="16" strokeWidth="2" />
        <line x1="9.2" y1="9.2" x2="7.3" y2="7.3" strokeWidth="1.8" />
      </g>
      <circle cx="16" cy="16" r="9.5" fill="#0C1B3A" stroke="#1E8FFF" strokeWidth="1.8" />
      <g stroke="white" strokeLinecap="round">
        <line x1="11" y1="10" x2="11" y2="22" strokeWidth="2.5" />
        <line x1="11" y1="16" x2="20" y2="10.5" strokeWidth="2.2" />
        <line x1="11" y1="16" x2="20" y2="21.5" strokeWidth="2.2" />
      </g>
    </svg>
  );
}
