import classNames from "classnames/bind";
import styles from "./styles.module.css";
import React, { useEffect, useState } from "react";
import { useInterval } from "@app/hook/useInterval.js";

const cx = classNames.bind(styles);

export function LoadingSpinner() {
    return <div className={cx("loading-spinner")}></div>;
}

export function PeriodicLoad<T>({
    factory,
    loading: loadingNode = <LoadingSpinner />,
    loaded: loadedNode,
    errorBanner = <>An error occurred while refreshing data</>,
    errorNoData = <>An error occurred while loading data</>,
    interval = 5000,
}: {
    factory: (abort: AbortSignal) => Promise<T>,
    loading?: React.ReactNode,
    loaded: React.ReactNode | ((data: T, lastLoaded: number) => React.ReactNode),
    errorBanner?: React.ReactNode | ((error: unknown) => React.ReactNode),
    errorNoData?: React.ReactNode | ((error: unknown) => React.ReactNode),
    interval?: number
}) {
    const [loading, setLoading] = useState(true);
    const [hasData, setHasData] = useState(false);
    const [hasError, setHasError] = useState(false);
    const [data, setData] = useState<T>();
    const [error, setError] = useState<unknown>();
    const [lastLoaded, setLastLoaded] = useState(Date.now());

    useEffect(() => {
        if (!loading) return;

        const controller = new AbortController();
        setLoading(true);
        factory(controller.signal)
            .then(data => {
                setLoading(false);
                setHasData(true);
                setHasError(false);
                setData(data);
                setLastLoaded(Date.now());
            })
            .catch(reason => {
                setLoading(false);
                setHasError(true);
                setError(reason);
            });

        return () => {
            controller.abort();
        };
    }, [factory, loading]);

    useInterval(() => {
        if (loading) return;
        setLoading(true);
    }, interval, { enabled: !loading, keys: [loading] });

    return <>
        {hasData && hasError ? (typeof errorBanner == "function" ? errorBanner(error) : errorBanner) : null}
        {hasData
            ? (typeof loadedNode == "function" ? loadedNode(data!, lastLoaded) : loadedNode)
            : hasError
                ? (typeof errorNoData == "function" ? errorNoData(error) : errorNoData)
                : loadingNode
        }
    </>;
}