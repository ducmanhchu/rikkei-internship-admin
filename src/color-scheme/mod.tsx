import React from "react";
import styles from "./styles.module.css";
import classNames from "classnames/bind";

const cx = classNames.bind(styles);

export function OklchColorScheme({ children, base = "oklch(0.61 0.25 26.1)" }: React.PropsWithChildren<{ base?: string }>) {
    return <span
        className={cx("color-scheme", "oklch")}
        style={{ "--scheme-oklch-base": base } as React.CSSProperties}
        children={children} />;
}