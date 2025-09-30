import { Link, To } from "react-router-dom";
import "./SidebarItem.css"
import React from "react";

export function SidebarItem({ icon, name, selected, to, children }: React.PropsWithChildren<{
    name?: string,
    icon?: string,
    selected?: boolean,
    to: To
}>) {
    return <div className={`sidebar-item ${selected ? "selected" : "not-selected"}`}>
        <Link className="content" to={to}>
            <div className="icon">{icon ?? ""}</div>
            <div className="label">{name ?? ""}</div>
        </Link>
        {children != null ? <div className="children">{children}</div> : null}
    </div>;
}