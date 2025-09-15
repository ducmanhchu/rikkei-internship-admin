import { RouteObject } from "react-router-dom";
import { addBanner, deleteBanner, getBanners, updateBanner, uploadBannerImage } from "../../services/admin.js";
import { Banners } from "../../pages/dashboard/manage/Banners.js";
import { handleRequest } from "../../utils/handleRequest.js";
import { PageErrorBoundary } from "../../pages/dashboard/PageErrorBoundary.js";
import { pagerFromSearchParams, sorterFromSearchParams } from "../../services/searchParams.js";

export const bannerRoute = {
  path: "banners",
  Component: Banners,
  ErrorBoundary: PageErrorBoundary,
  loader: ({ request: { url } }) => {
    const { searchParams } = new URL(url);

    return getBanners({
      keyword: searchParams.get("q") ?? undefined,
      pager: pagerFromSearchParams(searchParams),
      sorter: sorterFromSearchParams(searchParams)
    });
  },
  action: handleRequest({
    POST: async ({ request }) => {
      const form = await request.formData();
      const title = String(form.get("title") ?? "");
      await addBanner({ title });
      return null;
    }
  }),
  children: [
    {
      path: ":id",
      action: handleRequest({
        POST: async ({ params: { id }, request }) => {
          const form = await request.formData();
          const title = form.get("title") as string ?? "";
          await updateBanner(+id!!, { title });
          return null;
        },
        DELETE: async ({ params: { id } }) => {
          await deleteBanner(+id!!);
          return null;
        }
      }),
    },
    {
      path: "bulk-delete",
      action: handleRequest({
        DELETE: async ({ request }) => {
          for (const id of await request.json() as number[]) await deleteBanner(id);
          return null;
        }
      }),
    },
    {
      path: ":id/image",
      action: handleRequest({
        POST: async ({ params: { id }, request }) => {
          const form = await request.formData();
          const file = form.get("file") as (File | null);
          if (file != null) await uploadBannerImage(+id!!, file);
          return null;
        }
      })
    }
  ],
} satisfies RouteObject;
