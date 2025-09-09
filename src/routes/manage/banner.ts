import { redirect, RouteObject } from "react-router-dom";
import { Banners } from "../../pages/dashboard/manage/banners/Banners.js";
import { addBanner, deleteBanner, getBanners, updateBanner, uploadBannerImage } from "../../services/admin.js";

export const bannerRoute: RouteObject = {
  path: "banners",
  children: [
    {
      index: true,
      Component: Banners,
      loader: ({ request }) => getBanners(new URL(request.url).searchParams),
    },
    {
      path: "add",
      action: async ({ request }) => {
        switch (request.method) {
          case "POST": {
            const form = await request.formData();
            const title = String(form.get("title") ?? "");
            await addBanner({ title });
            throw redirect("..");
          }
          default: throw new Error(`Unsupported method: ${request.method}`);
        }
      }
    },
    {
      path: ":id",
      action: async ({ params: { id }, request }) => {
        switch (request.method) {
          case "POST": {
            const form = await request.formData();
            const title = form.get("title") as string ?? "";
            await updateBanner(+id!!, { title });
            return null;
          }
          case "DELETE":
            await deleteBanner(+id!!);
            return null;
          default: throw new Error(`Unsupported method: ${request.method}`);
        }
      }
    },
    {
      path: "bulk-delete",
      action: async ({ request }) => {
        for (const id of await request.json() as number[]) await deleteBanner(id);
        return null;
      }
    },
    {
      path: ":id/image",
      action: async ({ params: { id }, request }) => {
        switch (request.method) {
          case "POST": {
            const form = await request.formData();
            const file = form.get("file") as (File | null);
            if (file != null) await uploadBannerImage(+id!!, file);
            return null;
          }
          default: throw new Error(`Unsupported method: ${request.method}`);
        }
      }
    }
  ],
};
