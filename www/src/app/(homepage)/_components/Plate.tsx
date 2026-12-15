// Black-and-white "plates": one small abstract artwork per project, drawn in SVG.
// Each one finishes with a film-grain layer that uses the #grain filter defined in Exhibition.

const Grain = () => <rect width="440" height="560" filter="url(#grain)" />

function RadioBridge() {
  const radii = [14, 30, 48, 68, 90, 114, 140, 168, 198]
  return (
    <>
      <rect width="440" height="560" fill="#111" />
      <g fill="none" stroke="#E8E6E0" strokeWidth="0.7">
        {[150, 290].flatMap((cx) => radii.map((r) => <circle key={`${cx}-${r}`} cx={cx} cy="280" r={r} />))}
      </g>
      <circle cx="150" cy="280" r="3" fill="#F4F3EF" />
      <circle cx="290" cy="280" r="3" fill="#F4F3EF" />
      <Grain />
    </>
  )
}

function Khaya() {
  return (
    <>
      <rect width="440" height="560" fill="#D9D6CE" />
      <rect x="40" y="48" width="360" height="214" fill="#1A1A1A" />
      <rect x="40" y="280" width="360" height="104" fill="#4A4846" />
      <rect x="40" y="402" width="360" height="110" fill="#8C8983" />
      <Grain />
    </>
  )
}

function Recursive() {
  const squares = [
    [40, 100, 360, "#1A1A1A"],
    [80, 156, 280, "#3B3A38"],
    [120, 212, 200, "#66645F"],
    [160, 268, 120, "#96938C"],
    [200, 324, 40, "#D2CFC7"],
  ] as const
  return (
    <>
      <rect width="440" height="560" fill="#ECEAE4" />
      {squares.map(([x, y, s, fill]) => <rect key={s} x={x} y={y} width={s} height={s} fill={fill} />)}
      <Grain />
    </>
  )
}

function Tycoon() {
  const towers = [
    [40, 380, 26], [72, 330, 18], [96, 410, 34], [136, 260, 22], [164, 350, 30], [200, 300, 16],
    [222, 430, 40], [268, 220, 24], [298, 370, 28], [332, 320, 18], [356, 400, 44],
  ]
  return (
    <>
      <rect width="440" height="560" fill="#121212" />
      <g fill="#E4E1DA">
        {towers.map(([x, y, w]) => <rect key={x} x={x} y={y} width={w} height={520 - y} />)}
      </g>
      <rect x="40" y="519" width="360" height="1" fill="#E4E1DA" />
      <Grain />
    </>
  )
}

const plates: Record<string, { art: () => React.JSX.Element; label: string }> = {
  "drone-radio-bridge": { art: RadioBridge, label: "Concentric rings radiating from two points, overlapping" },
  "khaya-rewards": { art: Khaya, label: "Three stacked bands of grey, darkest at the top" },
  "recursive-language-model": { art: Recursive, label: "Nested grey squares receding toward a small square" },
  "world-tycoon": { art: Tycoon, label: "A low skyline of pale towers on black" },
}

export default function Plate({ slug }: { slug: string }) {
  const plate = plates[slug] ?? plates["recursive-language-model"]
  const Art = plate.art
  return (
    <svg className="plate" viewBox="0 0 440 560" role="img" aria-label={plate.label}>
      <Art />
    </svg>
  )
}
