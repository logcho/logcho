// Reads a GitHub user's public contribution calendar (the green squares on a profile)
// at build time, refreshed once a day. No token needed: it parses the same public
// HTML fragment the profile page loads.

export type ContributionDay = { date: string; level: 0 | 1 | 2 | 3 | 4 }

const DAY = /data-date="(\d{4}-\d{2}-\d{2})"[^>]*?data-level="([0-4])"/g

async function fetchYear(user: string, year: number): Promise<ContributionDay[]> {
  const url = `https://github.com/users/${user}/contributions?from=${year}-01-01&to=${year}-12-31`
  const res = await fetch(url, { next: { revalidate: 86400 } })
  if (!res.ok) throw new Error(`GitHub contributions ${year}: ${res.status}`)
  const html = await res.text()
  return Array.from(html.matchAll(DAY), (m) => ({ date: m[1], level: Number(m[2]) as ContributionDay["level"] }))
}

/** Every day from Jan 1 of `sinceYear` through today, oldest first. Empty if GitHub can't be reached. */
export async function getContributions(user: string, sinceYear: number): Promise<ContributionDay[]> {
  const today = new Date().toISOString().slice(0, 10)
  const years = Array.from({ length: new Date().getUTCFullYear() - sinceYear + 1 }, (_, i) => sinceYear + i)
  try {
    const all = (await Promise.all(years.map((y) => fetchYear(user, y)))).flat()
    const byDate = new Map(all.map((d) => [d.date, d]))
    return [...byDate.values()].filter((d) => d.date <= today).sort((a, b) => a.date.localeCompare(b.date))
  } catch {
    return []
  }
}
