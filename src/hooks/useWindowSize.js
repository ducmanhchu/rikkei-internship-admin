import { useEffect, useState } from "react";

/**
 * @returns {[number, number]}
 */
export function useWindowSize() {
    const [size, setSize] = useState([window.innerWidth, window.innerHeight]);

    function resizeObserver() {
        setSize([window.innerWidth, window.innerHeight]);
    }

    useEffect(() => {
        window.addEventListener("resize", resizeObserver);
        return () => window.removeEventListener("resize", resizeObserver);
    });

    return size;
}