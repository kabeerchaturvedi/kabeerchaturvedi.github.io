"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};
const currentYear = () => new Date().getFullYear();

/** The page is built once, so the year is read again in the visitor's browser. */
export function Year() {
  return useSyncExternalStore(subscribe, currentYear, currentYear);
}
