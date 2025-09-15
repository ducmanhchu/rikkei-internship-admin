import { useLocation } from "react-router-dom";
import { SidebarItemInfo, sidebarItems } from "../../routes/sidebar.js";
import { Sidebar } from "./Sidebar.js";
import { SidebarItem } from "./SidebarItem.js";
import { useTranslation } from "react-i18next";

export function AppSidebar({ expanded }: { expanded: boolean }) {
  const location = useLocation();
  const [t] = useTranslation();

  function makeSidebarItem(info: SidebarItemInfo, key: React.Key) {
    return <SidebarItem name={t(`route${info.pathname == "/" ? "" : info.pathname.replace(/\//g, ".")}.$`)} icon={info.icon} to={info.pathname} key={key} selected={info.pathname == location.pathname}>
      {info.children.map((e, i) => makeSidebarItem(e, i))}
    </SidebarItem>;
  }

  return <Sidebar expanded={expanded}>
    {sidebarItems.map((route, i) => makeSidebarItem(route, i))}
  </Sidebar>;
}