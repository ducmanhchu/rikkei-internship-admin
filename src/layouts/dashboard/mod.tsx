import React from "react";
import styles from "./styles.module.css";
import classnames from "classnames/bind";

const cx = classnames.bind(styles);

export interface DashboardLayout {
    sidebarVisible?: boolean;
    footerVisible?: boolean;
    headerStart?: React.ReactNode,
    headerEnd?: React.ReactNode,
    footer?: React.ReactNode,
    sidebar?: React.ReactNode
}

export function DashboardLayout({
    sidebarVisible = true,
    footerVisible = true,
    headerStart,
    headerEnd,
    footer,
    sidebar,
    children
}: React.PropsWithChildren<DashboardLayout>) {
    return <div className={cx("layout")}>
        <header>
            {headerStart}
            <span className={cx("spacer")}></span>
            {headerEnd}
        </header>
        <div className={cx("body")}>
            <div className={cx("sidebar", { visible: sidebarVisible })}>{sidebar}</div>
            <div className={cx("content")}>{children}</div>
        </div>
        <footer className={cx({ visible: footerVisible })}>{footer}</footer>
    </div>;
}