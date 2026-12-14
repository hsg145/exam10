export type ScreenKind = 'home' | 'quiz' | 'results';

const RAIN_DROPS = Array.from({ length: 26 }, (_, i) => ({
  left: (i * 37 + 5) % 100,
  delay: -((i * 0.47) % 3.4),
  duration: 2.6 + (i % 5) * 0.32,
  opacity: 0.12 + (i % 4) * 0.07,
}));

const STARS = Array.from({ length: 22 }, (_, i) => ({
  left: (i * 53 + 11) % 100,
  top: (i * 29 + 4) % 58,
  size: i % 6 === 0 ? 3 : 2,
  delay: -((i * 0.61) % 4),
}));

export function Backdrop({ variant }: { variant: ScreenKind }) {
  return (
    <div className={`backdrop backdrop--${variant}`} aria-hidden="true">
      <div className="backdrop__aurora backdrop__aurora--one" />
      <div className="backdrop__aurora backdrop__aurora--two" />
      <div className="backdrop__cloud backdrop__cloud--one" />
      <div className="backdrop__cloud backdrop__cloud--two" />
      <div className="backdrop__cloud backdrop__cloud--three" />
      <div className="backdrop__stars">
        {STARS.map((star, i) => (
          <span
            key={i}
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: star.size,
              height: star.size,
              animationDelay: `${star.delay}s`,
            }}
          />
        ))}
      </div>
      <div className="backdrop__rain">
        {RAIN_DROPS.map((drop, i) => (
          <span
            key={i}
            style={{
              left: `${drop.left}%`,
              animationDelay: `${drop.delay}s`,
              animationDuration: `${drop.duration}s`,
              opacity: drop.opacity,
            }}
          />
        ))}
      </div>
      <svg className="backdrop__mountains" viewBox="0 0 1440 420" preserveAspectRatio="none">
        <path
          d="M0 318 170 178 312 278 472 118 662 300 822 198 1002 310 1182 168 1360 300 1440 248V420H0Z"
          fill="#0D2033"
          opacity="0.82"
        />
        <path
          d="M0 362 132 280 292 352 432 248 602 360 762 300 942 372 1122 268 1292 352 1440 300V420H0Z"
          fill="#081525"
        />
        <path
          d="M0 402 180 358 360 394 560 348 760 398 980 356 1200 400 1440 362V420H0Z"
          fill="#050E1B"
        />
      </svg>
      <div className="backdrop__grid" />
      <div className="backdrop__vignette" />
    </div>
  );
}
