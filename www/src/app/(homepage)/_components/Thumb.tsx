// Small dark artworks that stand in for projects without a live site to screenshot.

const W = 440
const H = 550

function RadioBridge() {
  return (
    <g fill="none" stroke="#8A8A8A" strokeWidth="1.4">
      {[160, 280].flatMap((cx) =>
        [30, 70, 120, 180].map((r) => <circle key={`${cx}-${r}`} cx={cx} cy={H / 2} r={r} />),
      )}
    </g>
  )
}

function Recursive() {
  const squares = [
    [60, 115, 320, "#2A2A2A"],
    [110, 175, 220, "#4A4A4A"],
    [160, 235, 120, "#7A7A7A"],
    [200, 285, 40, "#BDBDBD"],
  ] as const
  return (
    <>
      {squares.map(([x, y, s, fill]) => (
        <rect key={s} x={x} y={y} width={s} height={s} fill={fill} />
      ))}
    </>
  )
}

function Tycoon() {
  const towers = [
    [70, 330, 26], [104, 280, 18], [130, 360, 34], [172, 220, 22], [202, 300, 30],
    [240, 250, 16], [264, 380, 36], [308, 190, 24], [340, 320, 28],
  ]
  return (
    <g fill="#8A8A8A">
      {towers.map(([x, y, w]) => (
        <rect key={x} x={x} y={y} width={w} height={460 - y} />
      ))}
    </g>
  )
}

const art: Record<string, { label: string; draw: () => React.ReactElement }> = {
  "drone-radio-bridge": { label: "Concentric rings spreading from two points", draw: RadioBridge },
  "recursive-language-model": { label: "Squares nested inside one another", draw: Recursive },
  "world-tycoon": { label: "A skyline of bars of different heights", draw: Tycoon },
}

export default function Thumb({ slug }: { slug: string }) {
  const piece = art[slug]
  return (
    <svg className="pf-thumb" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={piece?.label ?? ""}>
      <rect width={W} height={H} fill="#111" />
      {piece && <piece.draw />}
    </svg>
  )
}
