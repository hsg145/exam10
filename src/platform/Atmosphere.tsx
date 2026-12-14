/* Decorative ambient layer shared by every screen. Purely visual. */
export function Atmosphere() {
  return (
    <div className="atmo" aria-hidden="true">
      <span className="atmo__orb atmo__orb--1" />
      <span className="atmo__orb atmo__orb--2" />
      <span className="atmo__orb atmo__orb--3" />
      <span className="atmo__beam atmo__beam--1" />
      <span className="atmo__beam atmo__beam--2" />
      <div className="atmo__glyphs">
        <span style={{ top: '12%', insetInlineStart: '5%', animationDelay: '0s' }}>∫</span>
        <span style={{ top: '68%', insetInlineStart: '8%', animationDelay: '-3s' }}>π</span>
        <span style={{ top: '22%', insetInlineEnd: '6%', animationDelay: '-6s' }}>√</span>
        <span style={{ top: '78%', insetInlineEnd: '10%', animationDelay: '-2s' }}>س²</span>
        <span style={{ top: '44%', insetInlineStart: '2%', animationDelay: '-8s' }}>≠</span>
        <span style={{ top: '52%', insetInlineEnd: '3%', animationDelay: '-4.5s' }}>∑</span>
      </div>
      <svg className="atmo__curves" viewBox="0 0 1440 900" preserveAspectRatio="none">
        <path d="M-40 700 C 220 520, 380 860, 640 640 S 1080 420, 1500 610" />
        <path d="M-40 780 C 300 640, 520 900, 820 720 S 1180 560, 1500 700" />
      </svg>
    </div>
  );
}
