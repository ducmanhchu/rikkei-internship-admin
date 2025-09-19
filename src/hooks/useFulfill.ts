import { useState } from "react";

export function useFulfill(): [boolean, (promise: Promise<unknown>) => void] {
    const [done, setDone] = useState(true);
    return [done, promise => {
        setDone(false);
        promise.then(() => setDone(true)).catch(() => setDone(true));
    }];
}