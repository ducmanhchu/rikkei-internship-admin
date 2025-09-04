import "./Dashboard.css";
import { Outlet } from "react-router-dom";
import { Sidebar } from "../../components/sidebar/Sidebar";
import { useState } from "react";
import { Breadcrumb } from "../../components/breadcrumb/Breadcrumb";
import { useWindowSize } from "../../hooks/useWindowSize";

export function Dashboard() {
  const compactSidebar = useWindowSize()[0] < 600;
  const [sidebar, setSidebar] = useState(!compactSidebar);

  return <div className="dashboard">
    <header>
      <button type="button" className="icon" onClick={() => setSidebar(!sidebar)}>{sidebar ? "left_panel_close" : "left_panel_open"}</button>
      <Breadcrumb />
      <div className="spacer"></div>
      <button className="account-button" type="button" popovertarget="account-popover">Username here</button>
      <div id="account-popover" popover="auto">
        <button type="button">Logout</button>
      </div>
    </header>
    <div className="body">
      <Sidebar expanded={sidebar} />
      <div className="content" onPointerDown={compactSidebar ? () => setSidebar(false) : null}><Outlet /></div>
    </div>
  </div>;
}