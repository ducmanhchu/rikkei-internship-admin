import { Dashboard } from "../pages/Dashboard";
import { Home } from "../pages/Home";
import { Moderation } from "../pages/Moderation";
import { Reports } from "../pages/Reports";
import { Settings } from "../pages/Settings";
import { Statistics } from "../pages/Statistics";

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
    { path: "settings", Component: Settings, label: "Settings", icon: "settings" },
  ]
};