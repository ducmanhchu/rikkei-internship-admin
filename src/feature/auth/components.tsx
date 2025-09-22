import { useInterval } from "@app/hook/useInterval.js";
import { useAppDispatch, useAppSelector } from "@app/redux";
import { refreshThunk, slice } from "./redux.js";


/**
 * Special React component to keep user authorized by keep refreshing the access token in an interval.
 * 
 * ```tsx
 * return (
 *     <auth.components.KeepAuth interval={60000} />
 *     <App />
 * );
 * ```
 */
export function KeepAuth({ interval = 60_000 }: { interval?: number } = {}) {
    const accessToken = useAppSelector(slice.selectors.accessToken);
    const dispatch = useAppDispatch();

    useInterval(async () => {
        if (accessToken == null) return;
        await dispatch(refreshThunk(accessToken)).unwrap();
    }, interval, { enabled: accessToken != null, keys: [accessToken] });

    return <></>;
}