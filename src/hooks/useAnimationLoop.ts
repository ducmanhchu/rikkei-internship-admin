import { useEffect } from "react";

export function useAnimationLoop(
  callback: FrameRequestCallback,
  { enabled = true }: { enabled?: boolean },
) {
  useEffect(() => {
    if (!enabled) return;

    function animation(time: DOMHighResTimeStamp) {
      callback(time);
      if (enabled) requestAnimationFrame(animation);
    }

    requestAnimationFrame(animation);
  }, [enabled]);
}
