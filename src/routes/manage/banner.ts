import { ActionFunctionArgs, LoaderFunctionArgs, redirect, RouteObject } from "react-router-dom";
import { Banner, BannerInfo, BannerQueryResult, SortBy } from "../../services/service.js";
import { service } from "../../services/index.js";
import { Banners } from "../../pages/dashboard/manage/banners/Banners.js";
import { EditBanner } from "../../pages/dashboard/manage/banners/EditBanner.js";
import { AddBanner } from "../../pages/dashboard/manage/banners/AddBanner.js";

export const bannerRoute: RouteObject = {
  path: "banners",
  children: [
    {
      index: true,
      Component: Banners,
      loader: bannersLoader
    },
    {
      path: ":id",
      Component: EditBanner,
      loader: bannerEditLoader,
      action: bannerEditAction
    },
    {
      path: "add",
      Component: AddBanner,
      action: bannerAddAction
    }
  ],
};

async function bannersLoader({ request }: LoaderFunctionArgs): Promise<BannerQueryResult> {
  const search = new URL(request.url).searchParams;
  const keyword = search.get("q") ?? "";
  const sort: SortBy = search.get("sort") as (SortBy | undefined) ?? SortBy.None;
  const banners = await service.queryBanners({ keyword, sort });
  return banners;
}

async function bannerEditLoader({ params: { id } }: LoaderFunctionArgs): Promise<Banner> {
  return await service.getBannerById(+id!!);
}

function formToInfo(data: FormData): BannerInfo {
  const title = data.get("title") as string ?? "";
  const description = data.get("description") as string ?? "";
  const imageUrl = data.get("imageUrl") as string ?? "";
  const destination = data.get("destination") as string ?? "";
  return { title, description, imageUrl, destination };
}

async function bannerEditAction({ params: { id }, request }: ActionFunctionArgs): Promise<null> {
  switch (request.method) {
    case "POST":
      await service.updateBanner({ ...formToInfo(await request.formData()), id: +id!! });
      return null;
    case "DELETE":
      await service.deleteBanner(+id!!);
      throw redirect("..");
    default: throw new Error(`Unsupported method: ${request.method}`);
  }
}

async function bannerAddAction({ request }: ActionFunctionArgs): Promise<null> {
  switch (request.method) {
    case "POST":
      const { id } = await service.addBanner(formToInfo(await request.formData()));
      throw redirect(`../${id}`);
    default: throw new Error(`Unsupported method: ${request.method}`);
  }
}
