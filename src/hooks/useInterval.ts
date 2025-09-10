import { useEffect } from "react";

export function useInterval(callback: () => unknown, interval: number) {
  useEffect(() => {
    const task = setInterval(callback, interval);
    return () => clearInterval(task);
  });
}
