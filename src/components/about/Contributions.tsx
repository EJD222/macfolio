const shades = ["#ebedf0", "#c6dbf7", "#8fb8ee", "#5a8dd8", "#2f5fa8"];
const weeks = 52;

/** Repeatable pseudo-random levels, so server and browser draw the same grid. */
function sampleLevels() {
  let seed = 7;
  return Array.from({ length: weeks * 7 }, () => {
    seed = (seed * 48271) % 2147483647;
    return [0, 0, 1, 1, 2, 2, 3, 4][seed % 8];
  });
}

const levels = sampleLevels();

export function Contributions() {
  return (
    <svg viewBox={`0 0 ${weeks * 13 - 3} 88`} className="w-full max-w-168" role="img" aria-label="Sample contribution graph">
      {levels.map((level, i) => (
        <rect key={i} x={Math.floor(i / 7) * 13} y={(i % 7) * 13} width="10" height="10" rx="2" fill={shades[level]} />
      ))}
    </svg>
  );
}
