import { redirect, RouteObject } from "react-router-dom";
import { Genres } from "../../pages/dashboard/manage/genres/Genres.js";
import {
  addGenre,
  deleteGenre,
  getGenreById,
  getGenres,
  updateGenre,
} from "../../services/admin.js";

export const genresRoute: RouteObject = {
  path: "genres",
  children: [
    {
      index: true,
      Component: Genres,
      loader: ({ request }) => getGenres(new URL(request.url).searchParams),
    },
    {
      path: "add",
      action: async ({ request }) => {
        switch (request.method) {
          case "POST": {
            const form = await request.formData();
            const genreName = form.get("genreName") as string ?? "";
            await addGenre({ genreName });
            throw redirect("..");
          }
          default:
            throw new Error(`Unsupported method: ${request.method}`);
        }
      },
    },
    {
      path: "bulk-delete",
      action: async ({ request }) => {
        for (const id of await request.json() as number[]) await deleteGenre(id);
        return null;
      },
    },
    {
      path: ":id",
      loader: ({ params: { id } }) => getGenreById(+id!!),
      action: async ({ params: { id }, request }) => {
        switch (request.method) {
          case "POST": {
            const form = await request.formData();
            const genreName = form.get("genreName") as string ?? "";
            await updateGenre(+id!!, { genreName });
            throw redirect("..");
          }
          case "DELETE":
            await deleteGenre(+id!!);
            throw redirect("..");
          default:
            throw new Error(`Unsupported method: ${request.method}`);
        }
      },
    },
  ],
};
