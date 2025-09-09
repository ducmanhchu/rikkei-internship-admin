import "./DashboardLayout.css";
import { useState } from "react";
import { Breadcrumb } from "../components/breadcrumb/Breadcrumb.js";
import { useWindowSize } from "../hooks/useWindowSize.js";
import { AppSidebar } from "../components/sidebar/AppSidebar.js";
import { useNavigate } from "react-router-dom";

export function DashboardLayout({ children }: React.PropsWithChildren & {}) {
  const navigate = useNavigate();
  const compactSidebar = useWindowSize()[0] < 600;
  const [sidebar, setSidebar] = useState(!compactSidebar);

  return <div className="dashboard">
    <header>
      <button type="button" className="icon" onClick={() => setSidebar(!sidebar)}>{sidebar ? "left_panel_close" : "left_panel_open"}</button>
      <Breadcrumb />
      <div className="spacer"></div>
      <button type="button" className="account-button" popoverTarget="account-popover">Username here</button>
      <div id="account-popover" popover="auto">
        <button type="button" className="multipart no-collapse" onClick={() => navigate("/logout")}>
          <span className="icon">logout</span>
          <span className="label">Logout</span>
        </button>
      </div>
    </header>
    <div className="body">
      <AppSidebar expanded={sidebar} />
      <div
        className="content"
        onPointerDown={compactSidebar
          ? (e) => {
            e.preventDefault();
            e.stopPropagation();
            setSidebar(false);
          }
          : undefined}>{children}</div>
    </div>
  </div>;
}