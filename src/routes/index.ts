import { createBrowserRouter, RouteObject } from "react-router-dom";
import { Dashboard } from "../pages/dashboard/Dashboard.js";
import { Home } from "../pages/dashboard/Home.jsx";
import { Moderation } from "../pages/dashboard/Moderation.jsx";
import { Reports } from "../pages/dashboard/Reports.jsx";
import { Settings } from "../pages/dashboard/Settings.jsx";
import { Statistics } from "../pages/dashboard/Statistics.jsx";
import { Manage } from "../pages/dashboard/manage/Manage.js";
import { Genres } from "../pages/dashboard/manage/Genres.js";
import { AddGenre } from "../pages/dashboard/manage/AddGenre.js";
import { EditGenre } from "../pages/dashboard/manage/EditGenre.js";

export const routes: RouteObject[] = [
  {
    path: "/",
    Component: Dashboard,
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
          {
            path: "genres",
            children: [
              { index: true, Component: Genres },
              { path: "add", Component: AddGenre },
              { path: ":id", Component: EditGenre },
            ],
          },
        ],
      },
      { path: "settings", Component: Settings },
    ],
  },
];

export const router = createBrowserRouter(routes);
