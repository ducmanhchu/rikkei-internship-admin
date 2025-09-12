import { redirect, RouteObject } from "react-router-dom";
import { Songs } from "../../pages/dashboard/manage/songs/Songs.js";
import { Song } from "../../pages/dashboard/manage/songs/Song.js";
import { handleRequest } from "../../utils/handleRequest.js";
import { getSongs, takeDownSong } from "../../services/admin.js";
import { pagerFromSearchParams, sorterFromSearchParams } from "../../services/searchParams.js";

export const songsRoute = {
  path: "songs",
  children: [
    {
      index: true,
      Component: Songs,
      loader: ({ request: { url } }) => {
        const { searchParams } = new URL(url);

        return getSongs({
          keyword: searchParams.get("q") as string ?? undefined,
          pager: pagerFromSearchParams(searchParams),
          sorter: sorterFromSearchParams(searchParams)
        });
      }
    },
    {
      path: ":id",
      Component: Song,
      children: [
        {
          path: "takedown",
          action: handleRequest({
            DELETE: async ({ params: { id } }) => {
              await takeDownSong(Number(id));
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
          for (const id of ids) await takeDownSong(id);
          return null;
        }
      })
    }
  ]
} satisfies RouteObject;