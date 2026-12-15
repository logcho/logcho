import type { ContributionDay } from "@/lib/github-contributions"

// A self-portrait made of commit history: one square per day, read left to right,
// top to bottom, oldest first. The more that was built that day, the lighter the square.

const W = 340
const H = 425
const PAD = 22
const tones = ["#34332F", "#5A5853", "#8A8780", "#BDBAB2", "#EEEBE4"]

export default function SelfPortrait({ days }: { days: ContributionDay[] }) {
  const innerW = W - PAD * 2
  const innerH = H - PAD * 2
  const n = Math.max(days.length, 1)
  const cols = Math.max(1, Math.round(Math.sqrt((n * innerW) / innerH)))
  const rows = Math.ceil(n / cols)
  const cell = Math.min(innerW / cols, innerH / rows)
  const gap = cell * 0.18
  const size = cell - gap
  const x0 = (W - cols * cell + gap) / 2
  const y0 = (H - rows * cell + gap) / 2

  // One path per tone keeps the markup small: ~1,000 squares become 5 elements.
  const paths = tones.map(() => [] as string[])
  days.forEach((day, i) => {
    const x = x0 + (i % cols) * cell
    const y = y0 + Math.floor(i / cols) * cell
    paths[day.level].push(`M${x.toFixed(1)} ${y.toFixed(1)}h${size.toFixed(2)}v${size.toFixed(2)}h-${size.toFixed(2)}z`)
  })

  const first = days[0]?.date
  const last = days[days.length - 1]?.date
  const label = days.length
    ? `Self-portrait: ${days.length} squares, one for each day from ${first} to ${last}, lighter on days with more commits`
    : "Self-portrait"

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      <rect width={W} height={H} fill="#2A2927" />
      {paths.map((d, level) => d.length > 0 && <path key={level} d={d.join("")} fill={tones[level]} />)}
      <rect width={W} height={H} filter="url(#grain)" />
    </svg>
  )
}
