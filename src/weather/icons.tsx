import type { ReactNode } from 'react';

export type IconName =
  | 'arrow'
  | 'check'
  | 'close'
  | 'star'
  | 'bolt'
  | 'sparkle'
  | 'trophy'
  | 'target'
  | 'home'
  | 'replay'
  | 'book'
  | 'cloud'
  | 'wind';

interface IconProps {
  name: IconName;
  size?: number;
  className?: string;
}

export function Icon({ name, size = 18, className }: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.9}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {renderIcon(name)}
    </svg>
  );
}

function renderIcon(name: IconName): ReactNode {
  switch (name) {
    case 'arrow':
      return (
        <>
          <path d="M4 12h15" />
          <path d="m13 6 6 6-6 6" />
        </>
      );
    case 'check':
      return <path d="m4.5 12.5 4.7 4.7L19.5 6.8" />;
    case 'close':
      return (
        <>
          <path d="m6 6 12 12" />
          <path d="M18 6 6 18" />
        </>
      );
    case 'star':
      return (
        <path
          d="m12 2.8 2.75 5.57 6.15.9-4.45 4.33 1.05 6.12L12 16.83l-5.5 2.89 1.05-6.12L3.1 9.27l6.15-.9z"
          fill="currentColor"
          stroke="none"
        />
      );
    case 'bolt':
      return <path d="M13.2 2.5 5 13.4h5.4L9.5 21.5 19 10.2h-5.6z" fill="currentColor" stroke="none" />;
    case 'sparkle':
      return (
        <>
          <path d="M12 2.5 13.9 9l6.6 2-6.6 2-1.9 6.5L10.1 13 3.5 11l6.6-2z" fill="currentColor" stroke="none" />
          <path d="M19 16.5v4M17 18.5h4" strokeWidth={1.5} />
        </>
      );
    case 'trophy':
      return (
        <>
          <path d="M8 4h8v5a4 4 0 0 1-8 0z" />
          <path d="M8 5.5H4.5v1A3.5 3.5 0 0 0 8 10M16 5.5h3.5v1A3.5 3.5 0 0 1 16 10" />
          <path d="M12 13v4M8.5 21h7M10 21v-4h4v4" />
        </>
      );
    case 'target':
      return (
        <>
          <circle cx="12" cy="12" r="8.5" />
          <circle cx="12" cy="12" r="4.5" />
          <circle cx="12" cy="12" r="1" fill="currentColor" stroke="none" />
        </>
      );
    case 'home':
      return (
        <>
          <path d="M3.5 11 12 3.5 20.5 11" />
          <path d="M5.5 9.5V20h13V9.5" />
          <path d="M9.5 20v-5.5h5V20" />
        </>
      );
    case 'replay':
      return (
        <>
          <path d="M20.5 12a8.5 8.5 0 1 1-2.6-6.1" />
          <path d="M20.5 4.5V10H15" />
        </>
      );
    case 'book':
      return (
        <>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15.5H6.5A2.5 2.5 0 0 0 4 21z" />
          <path d="M4 18.5A2.5 2.5 0 0 1 6.5 16H20" />
          <path d="M8 7h8M8 10.5h6" />
        </>
      );
    case 'cloud':
      return (
        <path d="M6.5 18.5a4 4 0 0 1-.4-8A6 6 0 0 1 17.8 9a4.8 4.8 0 0 1 .7 9.5z" />
      );
    case 'wind':
      return (
        <>
          <path d="M3 8.5h9.5a2.8 2.8 0 1 0-2.8-2.8" />
          <path d="M3 12.5h13.5a3 3 0 1 1-3 3" />
          <path d="M3 16.5h6" />
        </>
      );
    default:
      return null;
  }
}

export function BrandMark({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" aria-hidden="true" focusable="false">
      <path
        d="M8.8 23.2a5.2 5.2 0 0 1-.8-10.3 7.2 7.2 0 0 1 13.8 1.5 4.6 4.6 0 0 1 .3 8.8z"
        fill="#F7FAFC"
      />
      <path d="M17.6 12.2 12.4 20h3.1l-1 6 5.9-8.5h-3.4l2-5.3z" fill="#101C35" />
    </svg>
  );
}

interface BrandProps {
  onClick?: () => void;
  compact?: boolean;
}

export function Brand({ onClick, compact = false }: BrandProps) {
  const inner = (
    <>
      <span className="brand__mark">
        <BrandMark />
      </span>
      <span>
        <span className="brand__name">WEATHER CHALLENGE</span>
        <span className="brand__sub">{compact ? 'UNIT 5 · DANGEROUS WEATHER' : 'ENGLISH GRAMMAR EDITION'}</span>
      </span>
    </>
  );

  if (onClick) {
    return (
      <button type="button" className="brand brand--button" onClick={onClick} aria-label="Back to home">
        {inner}
      </button>
    );
  }

  return <div className="brand">{inner}</div>;
}
