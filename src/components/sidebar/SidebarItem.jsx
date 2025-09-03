import { Link } from "react-router-dom";
import "./SidebarItem.css"

/**
 * @param {{
 *   icon?: string,
 *   label?: string,
 *   selected?: boolean,
 *   to: import("react-router-dom").To,
 *   children?: JSX.Element | JSX.Element[]
 * }} param0 
 */
export function SidebarItem({ icon, label, selected, to, children }) {
    return <div className={`sidebar-item ${selected ? "selected" : "not-selected"}`}>
        <Link className="content" to={to}>
            <div className="icon">{icon ?? ""}</div>
            <div className="label">{label ?? icon ?? ""}</div>
        </Link>
        {children != null ? <div className="children">{children}</div> : null}
    </div>;
}