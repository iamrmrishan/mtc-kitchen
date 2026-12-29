"use client";

import * as React from "react";

// Sri Lanka time, so the month turns over at local midnight.
const format = () =>
  new Date().toLocaleDateString("en-GB", {
    month: "long",
    year: "numeric",
    timeZone: "Asia/Colombo",
  });

const subscribe = () => () => {};

/**
 * Today's month and year, e.g. "December 2026". The page is prerendered, so
 * the server snapshot is the build month; the browser swaps in the real one
 * straight after hydration.
 */
export function CurrentMonth({ serverMonth }: { serverMonth: string }) {
  const month = React.useSyncExternalStore(subscribe, format, () => serverMonth);
  return <>{month}</>;
}
