import "./DashboardLayout.css";
import { useState } from "react";
import { Breadcrumb } from "../components/breadcrumb/Breadcrumb.js";
import { useWindowSize } from "../hooks/useWindowSize.js";
import { AppSidebar } from "../components/sidebar/AppSidebar.js";
import { useNavigate } from "react-router-dom";
import { User } from "../services/types.js";
import { MusicPlayer } from "../components/player/MusicPlayer.js";
import { useAppSelector } from "../redux/store.js";
import { playerSlice } from "../redux/player.js";

export function DashboardLayout({ children, user }: React.PropsWithChildren<{
  user: User
}>) {
  const navigate = useNavigate();
  const currentSong = useAppSelector(playerSlice.selectors.current);
  const compactSidebar = useWindowSize()[0] < 600;
  const [sidebar, setSidebar] = useState(!compactSidebar);

  return <div className="dashboard">
    <header>
      <button type="button" className="icon" onClick={() => setSidebar(!sidebar)}>{sidebar ? "left_panel_close" : "left_panel_open"}</button>
      <Breadcrumb />
      <div className="spacer"></div>
      <button type="button" className="multipart account-button" popoverTarget="account-popover">
        <span className="icon"><img src={user.profileImage ?? undefined} className="profile-image" /></span>
        <span className="label">{user.firstName} {user.lastName}</span>
      </button>
      <div id="account-popover" popover="auto">
        <div className="account-menu">
          <img src={user.profileImage ?? undefined} className="profile-image" />
          <div className="user-details">
            <span className="full-name">{user.firstName} {user.lastName}</span>
            <span className="email">{user.email}</span>
            <div className="actions">
              <button type="button" className="multipart no-collapse" onClick={() => navigate("/settings")}>
                <span className="icon">settings</span>
                <span className="label">Settings</span>
              </button>
              <button type="button" className="multipart no-collapse" onClick={() => navigate("/logout")}>
                <span className="icon">logout</span>
                <span className="label">Logout</span>
              </button>
            </div>
          </div>
        </div>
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
    <footer className={currentSong != null ? "visible" : "hidden"}><MusicPlayer /></footer>
  </div>;
}