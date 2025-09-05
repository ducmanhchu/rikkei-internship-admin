import { createBrowserRouter, RouteObject } from "react-router-dom";
import { Dashboard } from "../pages/dashboard/Dashboard.js";
import { Home } from "../pages/dashboard/Home.jsx";
import { Moderation } from "../pages/dashboard/Moderation.jsx";
import { Reports } from "../pages/dashboard/Reports.jsx";
import { Settings } from "../pages/dashboard/Settings.jsx";
import { Statistics } from "../pages/dashboard/Statistics.jsx";
import { Manage } from "../pages/dashboard/manage/Manage.js";
import { Genres } from "../pages/dashboard/manage/genres/Genres.js";
import { AddGenre } from "../pages/dashboard/manage/genres/AddGenre.js";
import { EditGenre } from "../pages/dashboard/manage/genres/EditGenre.js";
import { Banners } from "../pages/dashboard/manage/banners/Banners.js";
import { service } from "../services/index.js";
import { SortBy } from "../services/service.js";
import { BannerIndex } from "../pages/dashboard/manage/banners/BannerIndex.js";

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
            path: "banners",
            children: [
              {
                index: true,
                Component: Banners,
                async loader({ request }) {
                  const search = new URL(request.url).searchParams;
                  const keyword = search.get("q") ?? "";
                  const sort: SortBy = search.get("sort") as (SortBy | undefined) ?? SortBy.None;
                  const banners = await service.queryBanners({ keyword, sort });
                  return banners;
                }
              },
              { path: ":id", Component: BannerIndex }
            ],
          },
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
