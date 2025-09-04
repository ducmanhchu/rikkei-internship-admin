import { Dashboard } from "../../pages/dashboard/Dashboard";
import { Home } from "../../pages/dashboard/Home";
import { Moderation } from "../../pages/dashboard/Moderation";
import { Reports } from "../../pages/dashboard/Reports";
import { Settings } from "../../pages/dashboard/Settings";
import { Statistics } from "../../pages/dashboard/Statistics";
import { manageRoute } from "./manage";

/**
 * @type {import("react-router-dom").RouteObject}
 */
export const dashboardRoute = {
  path: "/",
  Component: Dashboard,
  children: [
    { index: true, Component: Home, label: "Home", icon: "home" },
    {
      path: "moderation",
      Component: Moderation,
      label: "Moderation",
      icon: "shield",
      children: [
        { path: "reports", Component: Reports, label: "Reports", icon: "report" }
      ]
    },
    { path: "stats", Component: Statistics, label: "Statistics", icon: "query_stats" },
    manageRoute,
    { path: "settings", Component: Settings, label: "Settings", icon: "settings" },
  ]
};