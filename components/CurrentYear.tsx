"use client";

import { useEffect, useState } from "react";

// The year for the copyright line. Pages are built ahead of time, so the
// server copy holds the year of the last deploy; the browser then swaps in
// today's year, so the footer never shows an old year to a visitor.
export default function CurrentYear({ initial = 2027 }: { initial?: number }) {
  const [year, setYear] = useState(initial);
  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);
  return <span suppressHydrationWarning>{year}</span>;
}
