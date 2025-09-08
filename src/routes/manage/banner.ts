import { LoaderFunctionArgs, RouteObject } from "react-router-dom";
import { BannerQueryResult, SortBy } from "../../services/service.js";
import { service } from "../../services/index.js";
import { Banners } from "../../pages/dashboard/manage/banners/Banners.js";
import { BannerIndex } from "../../pages/dashboard/manage/banners/BannerIndex.js";

export const bannerRoute: RouteObject = {
  path: "banners",
  children: [
    {
      index: true,
      Component: Banners,
      loader: bannersLoader
    },
    { path: ":id", Component: BannerIndex }
  ],
};

async function bannersLoader({ request }: LoaderFunctionArgs): Promise<BannerQueryResult> {
  const search = new URL(request.url).searchParams;
  const keyword = search.get("q") ?? "";
  const sort: SortBy = search.get("sort") as (SortBy | undefined) ?? SortBy.None;
  const banners = await service.queryBanners({ keyword, sort });
  return banners;
}
