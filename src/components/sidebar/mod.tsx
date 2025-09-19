import classNames from "classnames/bind";
import styles from "./styles.module.css";
import React from "react";
import { Link, To, useLocation } from "react-router-dom";

const cx = classNames.bind(styles);

export function Sidebar({ children, collapsed }: React.PropsWithChildren<{
    collapsed: boolean
}>) {
    return <div className={cx("sidebar", { collapsed })}>
        {children}
    </div>;
}

function joinPath(...parts: string[]): string {
    let newPath: string[] = [];

    for (let part of parts) {
        if (part.startsWith("/")) {
            newPath = [];
            part = part.substring(1);
        }

        for (const subpart of part.split("/")) {
            if (subpart == ".") continue;
            else if (subpart == "..") newPath.pop();
            else newPath.push(subpart);
        }
    }

    return "/" + newPath.join("/");
}

export function SidebarItem({ to, label, icon, children }: React.PropsWithChildren<{
    to: To,
    label: React.ReactNode,
    icon: string
}>) {
    const { pathname } = useLocation();
    const toPath = joinPath(pathname, typeof to == "string" ? to : to.pathname ?? ".");
    const selected = pathname == toPath;

    return <div className={cx("item", { selected })}>
        <Link to={to} className={cx("content")}>
            <span className={cx("icon")}>{icon}</span>
            <span className={cx("label")}>{label}</span>
        </Link>
        <div className={cx("children")}>
            {children}
        </div>
    </div>
}