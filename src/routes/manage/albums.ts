import { redirect, RouteObject } from "react-router-dom";
import { Albums } from "../../pages/dashboard/manage/albums/Albums.js";
import { getAlbums, takeDownAlbum } from "../../services/admin.js";
import { pagerFromSearchParams, sorterFromSearchParams } from "../../services/searchParams.js";
import { handleRequest } from "../../utils/handleRequest.js";
import { Album } from "../../pages/dashboard/manage/albums/Album.js";

export const albumsRoute = {
  path: "albums",
  children: [
    {
      index: true,
      Component: Albums,
      loader: ({ request: { url } }) => {
        const { searchParams } = new URL(url);

        return getAlbums({
          keyword: searchParams.get("q") as string ?? undefined,
          pager: pagerFromSearchParams(searchParams),
          sorter: sorterFromSearchParams(searchParams)
        });
      }
    },
    {
      path: ":id",
      Component: Album,
      children: [
        {
          path: "takedown",
          action: handleRequest({
            DELETE: async ({ params: { id } }) => {
              await takeDownAlbum(Number(id));
              throw redirect("../..");
            }
          })
        }
      ]
    },
    {
      path: "takedown-bulk",
      action: handleRequest({
        DELETE: async ({ request }) => {
          const ids = await request.json() as number[];
          for (const id of ids) await takeDownAlbum(id);
          return null;
        }
      })
    }
  ]
} satisfies RouteObject;
