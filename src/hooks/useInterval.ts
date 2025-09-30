import { useEffect } from "react";

export function useInterval(callback: () => unknown, interval: number, { enabled = true, keys = [] }: { enabled?: boolean, keys?: unknown[] } = {},
) {
    useEffect(() => {
        if (enabled) {
            const task = setInterval(callback, interval);
            return () => clearInterval(task);
        }
    }, [enabled, ...keys]);
}
