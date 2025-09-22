import { IconButton, MultipartButton } from "@app/component/button";
import { Popover } from "@app/component/popover";
import { client, musicPlayer, user } from "@app/feature";
import { DashboardLayout } from "@app/layout/dashboard";
import { useState } from "react";
import { Outlet, redirect, RouteObject, useLoaderData, useLocation, useNavigate } from "react-router-dom";
import styles from "./styles.module.css";
import classNames from "classnames/bind";
import { GlobalMusicPlayer } from "../music-player/components.js";
import { useAppSelector } from "@app/redux";
import { Sidebar, SidebarItem } from "@app/component/sidebar";
import { manageRoutes } from "./route.manage.js";
import { statsRoutes } from "./route.stats.js";

const cx = classNames.bind(styles);

export const routes: RouteObject[] = [
    {
        id: "dashboard",
        path: "/",
        loader: async () => {
            try {
                const info = await user.rest.getLoggedInUser();
                return info;
            } catch (e) {
                if (Error.isError(e)) throw e;
                if (e != null && typeof e == "object" && "code" in e && e.code == 401) throw redirect("/login");
            }
        },
        Component: () => {
            const navigate = useNavigate();
            const location = useLocation();
            const [sidebar, setSidebar] = useState(true);
            const footer = useAppSelector(musicPlayer.redux.slice.selectors.song) != null;
            const { firstName, lastName, email, profileImage } = useLoaderData() as client.Id<user.User>;

            return <DashboardLayout
                sidebarVisible={sidebar}
                footerVisible={footer}
                headerStart={<>
                    <IconButton onClick={() => setSidebar(!sidebar)}>{sidebar ? "left_panel_close" : "left_panel_open"}</IconButton>
                </>}
                headerEnd={<>
                    <MultipartButton
                        autoCollapse
                        style={{ anchorName: "--account-anchor" }}
                        image={<img src={profileImage ?? undefined} />}
                        label={<>{firstName} {lastName}</>}
                        popoverTarget="account-popover" />
                    <Popover
                        id="account-popover"
                        classes={[cx("account-popover")]}
                        style={{ positionAnchor: "--account-anchor" }}>
                        <div>
                            <img className={cx("profile-image")} src={profileImage ?? undefined} />
                            <div className={cx("content")}>
                                <span className={cx("name")}>{firstName} {lastName}</span>
                                <span className={cx("email")}>{email}</span>
                                <MultipartButton
                                    icon="logout"
                                    label="Logout"
                                    onClick={() => navigate({ pathname: "/logout", search: new URLSearchParams([["ref", location.pathname]]).toString() })} />
                            </div>
                        </div>
                    </Popover>
                </>}
                sidebar={
                    <Sidebar collapsed={!sidebar}>
                        <SidebarItem to={"/"} label="Dashboard" icon="home" />
                        <SidebarItem to={"/stats"} label="Stats" icon="analytics">
                            <SidebarItem to={"/stats/users"} label="Users" icon="group" />
                            <SidebarItem to={"/stats/genres"} label="Genres" icon="genres" />
                            <SidebarItem to={"/stats/subscriptions"} label="Subscriptions" icon="subscriptions" />
                        </SidebarItem>
                        <SidebarItem to={"/manage"} label="Manage" icon="database">
                            <SidebarItem to={"/manage/banners"} label="Banners" icon="ad" />
                            <SidebarItem to={"/manage/subscription-plans"} label="Subscription plans" icon="subscriptions" />
                            <SidebarItem to={"/manage/users"} label="Users" icon="group" />
                            <SidebarItem to={"/manage/genres"} label="Genres" icon="genres" />
                            <SidebarItem to={"/manage/albums"} label="Albums" icon="album" />
                            <SidebarItem to={"/manage/songs"} label="Songs" icon="music_note" />
                        </SidebarItem>
                    </Sidebar>
                }
                footer={
                    <div className={cx("music-player")}>
                        <GlobalMusicPlayer />
                    </div>
                }
                children={<Outlet />} />;
        },
        children: [
            {
                index: true,
                element: <>index</>
            },
            {
                path: "analytics",
                element: <>analytics</>
            },
            ...statsRoutes,
            ...manageRoutes
        ]
    }
] satisfies RouteObject[];
