import "./Sidebar.css";
import { useLocation } from "react-router-dom";
import { SidebarItemInfo, sidebarItems } from "../../routes/sidebar.js";
import { SidebarItem } from "./SidebarItem.js";

export function Sidebar({ expanded }: { expanded: boolean }) {
  const location = useLocation();

  function makeSidebarItem(info: SidebarItemInfo, key: React.Key) {
    return <SidebarItem name={info.name} icon={info.icon} to={info.pathname} key={key} selected={info.pathname == location.pathname}>
      {info.children.map((e, i) => makeSidebarItem(e, i))}
    </SidebarItem>;
  }

  return <div className={`sidebar ${expanded ? "expanded" : "collapsed"}`}>
    {sidebarItems.map((route, i) => makeSidebarItem(route, i))}
  </div>;
}
