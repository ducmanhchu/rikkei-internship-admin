import "./Sidebar.css";
import { useLocation } from "react-router-dom";
import { SidebarItem } from "./SidebarItem";
import { dashboardRoute } from "../../routes/dashboard/index";

/**
* @param {{
*   expanded: boolean
* }} param0 
*/
export function Sidebar({ expanded }) {
  const location = useLocation();

  /**
  * @param {import("react-router-dom").RouteObject} route 
  * @param {import("react").Key | null} key
  * @param {string | null} parent
  */
  function makeSidebarItem(route, key = null, parent = null) {
    const label = route.label ?? route.id ?? route.path ?? "n/a";
    const icon = route.icon ?? "question_mark";
    const path = (parent ?? "") + "/" + (route.index ? "" : route.path);
    const selected = location.pathname == path;

    return <SidebarItem key={key} label={label} icon={icon} to={path} selected={selected}>
      {(route.children ?? []).map((child, i) => {
        if (child.index || child.hidden) return;
        return makeSidebarItem(child, child.id ?? i, path);
      })}
    </SidebarItem>;
  }

  return <div className={`sidebar ${expanded ? "expanded" : "collapsed"}`}>
    {(dashboardRoute.children ?? []).map((route, i) => makeSidebarItem(route, i))}
  </div>;
}
