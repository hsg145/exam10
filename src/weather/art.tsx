import type { ReactNode } from 'react';
import type { WeatherIconKind } from './questions';

const SCENE_RAIN = Array.from({ length: 28 }, (_, i) => ({
  x: 18 + ((i * 67) % 484),
  y: 96 + ((i * 41) % 168),
  length: 10 + (i % 4) * 5,
}));

const SCENE_STARS = Array.from({ length: 16 }, (_, i) => ({
  x: 26 + ((i * 97) % 470),
  y: 18 + ((i * 37) % 96),
  r: i % 5 === 0 ? 1.7 : 1,
  opacity: 0.25 + (i % 4) * 0.12,
}));

export function StormScene() {
  return (
    <svg
      className="storm-scene"
      viewBox="0 0 520 360"
      role="img"
      aria-label="Dramatic storm clouds over mountains with rain, wind and lightning"
    >
      <defs>
        <linearGradient id="sceneSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#071224" />
          <stop offset="0.55" stopColor="#10354E" />
          <stop offset="1" stopColor="#176B87" />
        </linearGradient>
        <linearGradient id="sceneMountainBack" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1E4C66" />
          <stop offset="1" stopColor="#123449" />
        </linearGradient>
        <linearGradient id="sceneMountainMid" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#163D53" />
          <stop offset="1" stopColor="#0D2638" />
        </linearGradient>
        <linearGradient id="sceneMountainFront" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0C2234" />
          <stop offset="1" stopColor="#071625" />
        </linearGradient>
        <radialGradient id="sceneGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stopColor="#FFC857" stopOpacity="0.32" />
          <stop offset="1" stopColor="#FFC857" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="sceneMist" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#42B9D5" stopOpacity="0" />
          <stop offset="1" stopColor="#42B9D5" stopOpacity="0.18" />
        </linearGradient>
        <filter id="sceneBoltGlow" x="-80%" y="-80%" width="260%" height="260%">
          <feGaussianBlur stdDeviation="5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <rect width="520" height="360" fill="url(#sceneSky)" />
      <circle cx="392" cy="96" r="118" fill="url(#sceneGlow)" />

      {SCENE_STARS.map((star, i) => (
        <circle key={i} cx={star.x} cy={star.y} r={star.r} fill="#EAF2F8" opacity={star.opacity} />
      ))}

      <g className="scene-cloud scene-cloud--back" opacity="0.4">
        <ellipse cx="150" cy="70" rx="116" ry="24" fill="#7FA6BD" />
        <ellipse cx="250" cy="92" rx="94" ry="20" fill="#5D849C" />
        <ellipse cx="420" cy="60" rx="100" ry="18" fill="#5D849C" />
      </g>

      <path
        d="M0 262 72 196 112 228 182 150 252 224 312 174 392 242 452 202 520 254V360H0Z"
        fill="url(#sceneMountainBack)"
        opacity="0.72"
      />
      <path
        d="M0 304 92 234 162 276 242 204 322 270 402 226 472 282 520 256V360H0Z"
        fill="url(#sceneMountainMid)"
      />

      <g className="scene-rain" stroke="#8DE3F2" strokeWidth="1.2" strokeLinecap="round" opacity="0.34">
        {SCENE_RAIN.map((drop, i) => (
          <line key={i} x1={drop.x} y1={drop.y} x2={drop.x - 5} y2={drop.y + drop.length} />
        ))}
      </g>

      <g className="scene-cloud scene-cloud--front" fill="#20384F">
        <ellipse cx="86" cy="94" rx="76" ry="31" />
        <ellipse cx="150" cy="76" rx="56" ry="35" />
        <ellipse cx="42" cy="74" rx="40" ry="25" />
        <rect x="14" y="84" width="194" height="38" rx="19" />
      </g>
      <g fill="#2C4962" opacity="0.72">
        <ellipse cx="92" cy="70" rx="42" ry="20" />
        <ellipse cx="148" cy="60" rx="34" ry="22" />
        <ellipse cx="210" cy="102" rx="54" ry="18" />
      </g>

      <g filter="url(#sceneBoltGlow)">
        <path
          className="scene-bolt"
          d="M330 72 282 178h32l-24 92 78-120h-36l22-78z"
          fill="#FFC857"
          stroke="#FFE7A8"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
      </g>

      <g className="scene-wind" fill="none" stroke="#EAF2F8" strokeLinecap="round" opacity="0.22">
        <path d="M24 210c52 0 46-20 92-20s42 14 82 14" strokeWidth="2" />
        <path d="M54 232c34 0 36-12 68-12s34 8 60 8" strokeWidth="1.4" />
        <path d="M300 224c38 0 40-16 74-16" strokeWidth="1.4" />
      </g>

      <path
        d="M0 334 82 288 154 320 234 264 314 322 394 284 464 324 520 302V360H0Z"
        fill="url(#sceneMountainFront)"
      />

      <g fill="#081827" opacity="0.9">
        <path d="m36 330 12-26 12 26z" />
        <path d="m58 334 9-20 9 20z" />
        <path d="m458 328 12-24 12 24z" />
        <path d="m480 334 8-17 8 17z" />
      </g>

      <rect x="0" y="308" width="520" height="52" fill="url(#sceneMist)" />
      <path d="M0 348c90-10 130 4 210-2s120-12 190-4 90 6 120 2" fill="none" stroke="#8DE3F2" strokeWidth="1" opacity="0.16" />
    </svg>
  );
}

const ART_LABELS: Record<WeatherIconKind, string> = {
  cold: 'Cold weather illustration',
  storm: 'Thunderstorm illustration',
  wind: 'Strong wind illustration',
  mountain: 'Mountain ridge illustration',
  forecast: 'Weather forecast illustration',
  heat: 'High temperature illustration',
  rain: 'Heavy rain illustration',
  rescue: 'Emergency team illustration',
  everest: 'Mount Everest illustration',
};

export function QuestionArt({ kind }: { kind: WeatherIconKind }) {
  return (
    <svg className={`q-art q-art--${kind}`} viewBox="0 0 120 120" role="img" aria-label={ART_LABELS[kind]}>
      {renderArt(kind)}
    </svg>
  );
}

function renderArt(kind: WeatherIconKind): ReactNode {
  switch (kind) {
    case 'cold':
      return (
        <>
          <circle cx="60" cy="60" r="46" fill="#42B9D5" opacity="0.12" />
          <rect x="48" y="22" width="24" height="56" rx="12" fill="none" stroke="#EAF2F8" strokeWidth="5" />
          <path d="M60 34v34" stroke="#FFC857" strokeWidth="5" strokeLinecap="round" />
          <circle cx="60" cy="84" r="14" fill="#42B9D5" />
          <circle cx="60" cy="84" r="7" fill="#EAF2F8" opacity="0.55" />
          <g stroke="#9FE4F4" strokeWidth="3" strokeLinecap="round">
            <path d="M92 24v18M84 29l16 8M100 29l-16 8" />
            <path d="M20 44v14M14 48l12 6M26 48l-12 6" />
          </g>
          <circle cx="94" cy="58" r="2" fill="#EAF2F8" opacity="0.6" />
          <circle cx="24" cy="72" r="2" fill="#EAF2F8" opacity="0.45" />
        </>
      );
    case 'storm':
      return (
        <>
          <circle cx="60" cy="60" r="46" fill="#176B87" opacity="0.16" />
          <path
            d="M34 62c-8 0-14-6-14-13s6-13 14-13c1-10 9-18 20-18 9 0 17 6 19 14 2-1 4-1 6-1 8 0 15 6 15 15s-7 16-15 16z"
            fill="#EAF2F8"
            opacity="0.92"
          />
          <path d="M60 56 47 80h11l-4 19 19-27H61l7-16z" fill="#FFC857" />
          <g stroke="#42B9D5" strokeWidth="3" strokeLinecap="round">
            <path d="M36 90l-4 11M57 92l-4 11M78 90l-4 11" />
          </g>
          <path d="M18 108h84" stroke="#EAF2F8" strokeWidth="2" strokeLinecap="round" opacity="0.18" />
        </>
      );
    case 'wind':
      return (
        <>
          <circle cx="60" cy="60" r="46" fill="#42B9D5" opacity="0.12" />
          <path d="M18 44h50a9 9 0 1 0-9-9" fill="none" stroke="#EAF2F8" strokeWidth="5" strokeLinecap="round" />
          <path d="M18 62h64a10 10 0 1 1-10 10" fill="none" stroke="#42B9D5" strokeWidth="5" strokeLinecap="round" />
          <path d="M18 80h36" fill="none" stroke="#EAF2F8" strokeWidth="5" strokeLinecap="round" opacity="0.5" />
          <circle cx="94" cy="62" r="3.5" fill="#FFC857" />
          <circle cx="28" cy="94" r="2.5" fill="#9FE4F4" opacity="0.6" />
        </>
      );
    case 'mountain':
      return (
        <>
          <circle cx="60" cy="60" r="46" fill="#20B486" opacity="0.1" />
          <circle cx="88" cy="28" r="11" fill="#FFC857" />
          <path d="M10 96 44 32l22 40 12-18 32 42z" fill="#176B87" />
          <path d="M44 32 57 58 49 54 42 62 35 49z" fill="#EAF2F8" opacity="0.9" />
          <path d="M6 100 34 66 52 86 66 70 114 100z" fill="#20B486" opacity="0.34" />
          <path d="M10 102h100" stroke="#20B486" strokeWidth="4" strokeLinecap="round" />
        </>
      );
    case 'forecast':
      return (
        <>
          <circle cx="60" cy="60" r="46" fill="#FFC857" opacity="0.1" />
          <circle cx="76" cy="36" r="15" fill="#FFC857" />
          <g stroke="#FFC857" strokeWidth="2.5" strokeLinecap="round" opacity="0.7">
            <path d="M76 14v-5M76 63v-5M98 36h5M49 36h5M91 21l4-4M57 55l4-4M91 51l4 4M57 17l4 4" />
          </g>
          <path
            d="M30 66c-7 0-12-5-12-11s5-11 12-11c1-9 8-15 17-15 8 0 14 5 16 12 2-1 4-1 5-1 7 0 13 5 13 13s-6 13-13 13z"
            fill="#EAF2F8"
            opacity="0.9"
          />
          <path d="M18 90h84" stroke="#42B9D5" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
          <path d="M24 84 38 74 50 80 64 66 78 72 94 56" fill="none" stroke="#20B486" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="94" cy="56" r="4" fill="#20B486" />
        </>
      );
    case 'heat':
      return (
        <>
          <circle cx="60" cy="60" r="46" fill="#FFC857" opacity="0.1" />
          <circle cx="48" cy="46" r="19" fill="#FFC857" />
          <g stroke="#FFC857" strokeWidth="2.5" strokeLinecap="round" opacity="0.65">
            <path d="M48 16v-5M48 81v-5M78 46h5M13 46h5M69 25l4-4M27 67l-4 4M69 67l4 4M27 25l-4-4" />
          </g>
          <rect x="80" y="26" width="13" height="52" rx="6.5" fill="none" stroke="#EAF2F8" strokeWidth="4" />
          <circle cx="86.5" cy="84" r="10" fill="#E24C64" />
          <path d="M86.5 38v36" stroke="#E24C64" strokeWidth="4" strokeLinecap="round" />
          <path d="M18 102h84" stroke="#42B9D5" strokeWidth="2" strokeLinecap="round" opacity="0.3" />
        </>
      );
    case 'rain':
      return (
        <>
          <circle cx="60" cy="60" r="46" fill="#176B87" opacity="0.16" />
          <path
            d="M34 60c-8 0-14-6-14-13s6-13 14-13c1-10 9-18 20-18 9 0 17 6 19 14 2-1 4-1 6-1 8 0 15 6 15 15s-7 16-15 16z"
            fill="#EAF2F8"
            opacity="0.9"
          />
          <g stroke="#42B9D5" strokeWidth="4" strokeLinecap="round">
            <path d="M36 76l-6 15M57 78l-6 15M78 76l-6 15M48 96l-4 10M69 98l-4 10" />
          </g>
          <path d="M18 112h84" stroke="#EAF2F8" strokeWidth="2" strokeLinecap="round" opacity="0.2" />
        </>
      );
    case 'rescue':
      return (
        <>
          <circle cx="60" cy="60" r="46" fill="#20B486" opacity="0.1" />
          <g fill="none" stroke="#9FE4F4" strokeWidth="3" strokeLinecap="round" opacity="0.55">
            <path d="M30 30c-7 7-7 18 0 25M90 30c7 7 7 18 0 25" />
            <path d="M37 37c-4 4-4 11 0 15M83 37c4 4 4 11 0 15" />
          </g>
          <path d="M22 70a38 38 0 0 1 76 0v7H22z" fill="#EAF2F8" opacity="0.9" />
          <rect x="15" y="73" width="90" height="10" rx="5" fill="#42B9D5" />
          <path d="M60 34v24" stroke="#176B87" strokeWidth="4" strokeLinecap="round" />
          <circle cx="60" cy="43" r="6" fill="#FFC857" />
          <path d="M52 60h16M60 52v16" stroke="#20B486" strokeWidth="5" strokeLinecap="round" />
          <path d="M32 96c10 6 46 6 56 0" fill="none" stroke="#EAF2F8" strokeWidth="2" strokeLinecap="round" opacity="0.25" />
        </>
      );
    case 'everest':
      return (
        <>
          <circle cx="60" cy="60" r="46" fill="#42B9D5" opacity="0.1" />
          <circle cx="88" cy="26" r="10" fill="#FFC857" />
          <path d="M10 100 48 22 92 100z" fill="#176B87" />
          <path d="M48 22 58 45 51 42 45 52 37 39z" fill="#EAF2F8" />
          <path d="M48 22V7" stroke="#EAF2F8" strokeWidth="3" strokeLinecap="round" />
          <path d="M48 7h16l-5 6 5 6H48z" fill="#FFC857" />
          <path d="M6 102h108" stroke="#20B486" strokeWidth="4" strokeLinecap="round" />
          <path d="M20 86h13M86 76h14M74 88h9" stroke="#EAF2F8" strokeWidth="2" strokeLinecap="round" opacity="0.22" />
        </>
      );
    default:
      return null;
  }
}
