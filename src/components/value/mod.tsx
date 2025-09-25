import { useInterval } from "@app/hook/useInterval.js";
import { useEffect, useMemo, useState } from "react";

export function Duration({ value }: { value: number }) {
    const seconds = Math.floor(value / 1000);
    return `${Math.floor(seconds / 60).toString().padStart(2, "0")}:${(seconds % 60).toString().padStart(2, "0")}`;
}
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
    useInterval(() => setDisplay(getDisplay()), 1000, { keys: [utc] });
    useEffect(() => setDisplay(getDisplay()), [utc]);
    return display;
}
