// Rebuild once a day so the commit-history self-portrait stays current.
export const revalidate = 86400;

import Exhibition from "./_components/Exhibition";

export default function Home() {
  return <Exhibition />;
}
