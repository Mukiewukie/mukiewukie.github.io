const AVATAR_GRID_WIDTH = 12;
const HEAD_ROW_COUNT = 9;

// Each character is one pixel; periods leave that part of the image transparent.
const AVATAR_ROWS = [
  "...hhhhhh...", "..hhhhhhhh..", ".hhhHhhhhhh.", ".hhhhhhhhhh.", ".hssssssssh.",
  ".hsessssesh.", ".hssssssssh.", "..sssmmsss..", "...ssssss...", "..tttttttt..",
  ".stttttttts.", ".sttTttTtts.", ".stttttttts.", "..tttttttt..", "..pppppppp..",
  "..ppp..ppp..", "..ppp..ppp..", "..bbb..bbb..",
];
const PIXEL_COLORS: Record<string, string> = {
  h: "#15110f", H: "#2e2723", s: "#b9784a", e: "#0b0908", m: "#6e3b2a",
  t: "#7c3aed", T: "#7c3aed", p: "#315a92", b: "#315a92",
};

export function PixelAvatar({ size = 96, head = false }: { size?: number; head?: boolean }) {
  const rows = head ? AVATAR_ROWS.slice(0, HEAD_ROW_COUNT) : AVATAR_ROWS;

  return (
    <svg
      className="px"
      role="img"
      aria-label="Pixel-art avatar of Mukesh"
      viewBox={`0 0 ${AVATAR_GRID_WIDTH} ${rows.length}`}
      width={size}
      height={(size * rows.length) / AVATAR_GRID_WIDTH}
    >
      <g className="px-b">
        {rows.flatMap((row, rowIndex) =>
          [...row].map((pixel, columnIndex) =>
            pixel === "." ? null : (
              <rect
                key={`${columnIndex}-${rowIndex}`}
                x={columnIndex}
                y={rowIndex}
                width="1.02"
                height="1.02"
                fill={PIXEL_COLORS[pixel]}
                className={pixel === "e" ? "px-e" : undefined}
              />
            )
          )
        )}
      </g>
    </svg>
  );
}
