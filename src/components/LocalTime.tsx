"use client";

import { useSyncExternalStore } from "react";

function subscribe(cb: () => void) {
  const id = setInterval(cb, 15_000);
  return () => clearInterval(id);
}

// Minute-precision timestamp so the snapshot is stable between ticks.
const getNow = () => Math.floor(Date.now() / 60_000);

function status(hour: number, weekend: boolean) {
  if (hour >= 23 || hour < 7) return "I'm probably asleep. I'll reply in the morning.";
  if (hour < 9) return "Having my morning coffee before work.";
  if (weekend) return "It's the weekend, but I still check messages.";
  if (hour < 19) return "I'm at my desk, so now's a good time to write.";
  return "Evening here, but I'm still checking messages.";
}

/** Live local time in the owner's time zone, plus a guess at what they're doing. Renders nothing on the server. */
export function LocalTime({
  timeZone,
  place,
  className = "",
  withStatus = true,
}: {
  timeZone: string;
  place: string;
  className?: string;
  withStatus?: boolean;
}) {
  const minute = useSyncExternalStore(subscribe, getNow, () => null);
  if (minute === null) return <span className={className}>&nbsp;</span>;

  const now = new Date(minute * 60_000);
  const time = new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", minute: "2-digit" }).format(now);
  const parts = new Intl.DateTimeFormat("en-US", { timeZone, hour: "numeric", hourCycle: "h23", weekday: "short" }).formatToParts(now);
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 12);
  const weekday = parts.find((p) => p.type === "weekday")?.value ?? "";
  const weekend = weekday === "Sat" || weekday === "Sun";

  return (
    <span className={className}>
      It&apos;s {time} in {place}.{withStatus && <> {status(hour, weekend)}</>}
    </span>
  );
}
