import { createBrowserRouter, RouteObject } from "react-router-dom";
import { Dashboard } from "../pages/dashboard/Dashboard.js";
import { Home } from "../pages/dashboard/Home.jsx";
import { Manage } from "../pages/dashboard/manage/Manage.js";
import { bannerRoute } from "./manage/banner.js";
import { genresRoute } from "./manage/genres.js";
import { loginRoute } from "./auth/login.js";
import { logoutRoute } from "./auth/logout.js";
import { subscriptionsRoute } from "./manage/subscriptionPlans.js";
import { usersRoute } from "./manage/users.js";
import { getLoggedInUser } from "../services/admin.js";
import { albumsRoute } from "./manage/albums.js";
import { songsRoute } from "./manage/songs.js";

export const routes = [
  {
    id: "dashboard",
    path: "/",
    Component: Dashboard,
    loader: () => getLoggedInUser(),
    children: [
      { index: true, Component: Home },
      {
        path: "manage",
        children: [
          { index: true, Component: Manage },
          usersRoute,
          bannerRoute,
          genresRoute,
          albumsRoute,
          songsRoute,
          subscriptionsRoute,
        ],
      },
    ],
  },
  loginRoute,
  logoutRoute,
] satisfies RouteObject[];

export const router = createBrowserRouter(routes);
