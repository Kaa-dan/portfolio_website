"use client";

import { useSyncExternalStore } from "react";

const EVENT = "pathchange";

function subscribe(cb: () => void) {
  addEventListener("popstate", cb);
  addEventListener(EVENT, cb);
  return () => {
    removeEventListener("popstate", cb);
    removeEventListener(EVENT, cb);
  };
}

const read = () => new URLSearchParams(location.search).get("for");

/** The visitor's chosen path, kept in the URL (?for=website) so it can be shared. */
export function usePath() {
  return useSyncExternalStore(subscribe, read, () => null);
}

export function choosePath(id: string | null) {
  const url = new URL(location.href);
  if (id) url.searchParams.set("for", id);
  else url.searchParams.delete("for");
  history.pushState(null, "", url);
  dispatchEvent(new Event(EVENT));
}
