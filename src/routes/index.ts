import { createBrowserRouter, RouteObject } from "react-router-dom";
import { Dashboard } from "../pages/dashboard/Dashboard.js";
import { Home } from "../pages/dashboard/Home.jsx";
import { Moderation } from "../pages/dashboard/Moderation.jsx";
import { Reports } from "../pages/dashboard/Reports.jsx";
import { Settings } from "../pages/dashboard/Settings.jsx";
import { Statistics } from "../pages/dashboard/Statistics.jsx";
import { Manage } from "../pages/dashboard/manage/Manage.js";
import { bannerRoute } from "./manage/banner.js";
import { genresRoute } from "./manage/genres.js";
import { getAuthTokenOrRedirect } from "../services/auth.js";
import { loginRoute } from "./auth/login.js";
import { logoutRoute } from "./auth/logout.js";
import { subscriptionsRoute } from "./manage/subscriptionPlans.js";
import { usersRoute } from "./manage/users.js";

export const routes = [
  {
    path: "/",
    Component: Dashboard,
    async loader() {
      getAuthTokenOrRedirect();
      // TODO: Check token validity?
      return null;
    },
    children: [
      { index: true, Component: Home },
      {
        path: "moderation",
        Component: Moderation,
        children: [
          { path: "reports", Component: Reports },
        ],
      },
      { path: "stats", Component: Statistics },
      {
        path: "manage",
        children: [
          { index: true, Component: Manage },
          usersRoute,
          bannerRoute,
          genresRoute,
          subscriptionsRoute,
        ],
      },
      { path: "settings", Component: Settings },
    ],
  },
  loginRoute,
  logoutRoute,
] satisfies RouteObject[];

export const router = createBrowserRouter(routes);
