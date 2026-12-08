import { useMemo } from "react";

// Animated flowing lines fixed behind the whole page.
// Two mirrored layers (position 1 and -1) just like the live site.
function Layer({ position }) {
  const paths = useMemo(
    () =>
      Array.from({ length: 36 }, (_, i) => {
        const a = i * 5 * position;
        const b = i * 6;
        return {
          id: i,
          d: `M-${380 - a} -${189 + b}C-${380 - a} -${189 + b} -${312 - a} ${216 - b} ${152 - a} ${343 - b}C${616 - a} ${470 - b} ${684 - a} ${875 - b} ${684 - a} ${875 - b}`,
          width: 0.5 + i * 0.03,
          opacity: 0.1 + i * 0.03,
          duration: 20 + ((i * 7) % 11),
          delay: -((i * 3) % 13),
        };
      }),
    [position]
  );

  return (
    <svg className="paths-layer" viewBox="0 0 696 316" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      {paths.map((p) => (
        <path
          key={p.id}
          d={p.d}
          pathLength="1"
          stroke="currentColor"
          strokeWidth={p.width}
          strokeOpacity={p.opacity}
          className="path-line"
          style={{ animationDuration: `${p.duration}s`, animationDelay: `${p.delay}s` }}
        />
      ))}
    </svg>
  );
}

export default function BackgroundPaths() {
  return (
    <div className="paths" aria-hidden="true">
      <Layer position={1} />
      <Layer position={-1} />
    </div>
  );
}
