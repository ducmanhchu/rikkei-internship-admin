import { useMemo, useState } from "react";
import { useInterval } from "../../hooks/useInterval.js";

export function Moment({ utc }: { utc: number }) {
  const relativeFormatter = useMemo(() => new Intl.RelativeTimeFormat(), []);
  const absoluteFormatter = useMemo(() => new Intl.DateTimeFormat(undefined, { dateStyle: "medium", timeStyle: "short" }), []);

  function getDisplay() {
    const deltaSec = Math.floor((utc - Date.now()) / 1000);
    if (deltaSec == 0) return "Now";
    if (Math.abs(deltaSec) < 60) return relativeFormatter.format(deltaSec, "seconds");
    if (Math.abs(deltaSec) < 60 * 60) return relativeFormatter.format(Math.floor(deltaSec / 60), "minutes");
    if (Math.abs(deltaSec) < 24 * 60 * 60) return relativeFormatter.format(Math.floor(deltaSec / 60 / 60), "hours");
    return absoluteFormatter.format(utc);
  }

  const [display, setDisplay] = useState(getDisplay());
  useInterval(() => setDisplay(getDisplay()), 1000);
  return display;
}