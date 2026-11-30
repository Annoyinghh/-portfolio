export function Arrow({ dir = 'right' }) {
  return (
    <svg className="arrow" data-dir={dir} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M2 8h11.5M9 3.5 13.5 8 9 12.5" />
    </svg>
  );
}

export function CropMarks() {
  return (
    <span className="crop" aria-hidden="true">
      <i data-corner="tl" /><i data-corner="tr" /><i data-corner="bl" /><i data-corner="br" />
    </span>
  );
}

export function RegMark() {
  return (
    <svg className="reg-mark" viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="6.5" />
      <path d="M12 0v24M0 12h24" />
    </svg>
  );
}

export function ColorBar() {
  return (
    <span className="color-bar" aria-hidden="true">
      <i /><i /><i /><i /><i /><i /><i />
    </span>
  );
}

export function Ring() {
  return (
    <svg className="hand-stroke ring" viewBox="0 0 400 220" preserveAspectRatio="none" aria-hidden="true">
      <path pathLength="1" d="M70 34C150 6 300 4 366 58c54 52-16 142-166 150C80 214 6 168 18 102 28 52 110 16 250 20" />
    </svg>
  );
}

export function HandArrow({ shape = 'down' }) {
  return shape === 'down' ? (
    <svg className="hand-stroke hand-arrow" viewBox="0 0 30 60" aria-hidden="true">
      <path pathLength="1" d="M14 2c3 16-2 32 1 52" />
      <path pathLength="1" d="M6 43l9 13 10-14" />
    </svg>
  ) : (
    <svg className="hand-stroke hand-arrow" viewBox="0 0 44 60" aria-hidden="true">
      <path pathLength="1" d="M8 2C5 24 9 43 34 46" />
      <path pathLength="1" d="M25 37l10 9-11 8" />
    </svg>
  );
}

export function Seal({ name }) {
  const [a, b, c] = name;
  return (
    <span className="seal" role="img" aria-label={`${name}印`}>
      <svg width="0" height="0" aria-hidden="true">
        <filter id="seal-ink" x="-6%" y="-6%" width="112%" height="112%">
          <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7" result="grain" />
          <feDisplacementMap in="SourceGraphic" in2="grain" scale="3" result="edge" />
          <feTurbulence type="fractalNoise" baseFrequency=".04 .06" numOctaves="3" seed="4" />
          <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -2 2.15" result="wear" />
          <feComposite in="edge" in2="wear" operator="in" />
        </filter>
      </svg>
      <span className="seal-face" aria-hidden="true">
        <i>{c}</i><i>{a}</i><i>印</i><i>{b}</i>
      </span>
    </span>
  );
}
