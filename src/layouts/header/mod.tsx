import classnames from "classnames/bind";
import styles from "./styles.module.css";
import React from "react";

const cx = classnames.bind(styles);

/**
 * A simple layout with header bar and content.
 * 
 * Typically the `blockStart` slot will be used for query controls and selection manipulation button, while `blockEnd`
 * slot will be used for actions that manipulates the content.
 */
export function HeaderLayout({ start, end, children }: React.PropsWithChildren<{
    start?: React.ReactNode,
    end?: React.ReactNode
}>) {
    return <div className={cx("layout")}>
        <header>
            {start}
            <span className={cx("spacer")}></span>
            {end}
        </header>
        <div className={cx("content")}>{children}</div>
    </div>;
}