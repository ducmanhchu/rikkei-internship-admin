import { RouteObject } from "react-router-dom";
import { Genres } from "../../pages/dashboard/manage/Genres.js";
import { addGenre, deleteGenre, getGenres, updateGenre } from "../../services/admin.js";
import { handleRequest } from "../../utils/handleRequest.js";
import { PageErrorBoundary } from "../../pages/dashboard/PageErrorBoundary.js";
import { pagerFromSearchParams, sorterFromSearchParams } from "../../services/searchParams.js";

export const genresRoute = {
  path: "genres",
  Component: Genres,
  ErrorBoundary: PageErrorBoundary,
  loader: ({ request: { url } }) => {
    const { searchParams } = new URL(url);

    return getGenres({
      keyword: searchParams.get("q") as string ?? undefined,
      pager: pagerFromSearchParams(searchParams),
      sorter: sorterFromSearchParams(searchParams)
    });
  },
  action: handleRequest({
    POST: async ({ request }) => {
      const form = await request.formData();
      const genreName = form.get("genreName") as string ?? "";
      await addGenre({ genreName });
      return null;
    }
  }),
  children: [
    {
      path: "bulk-delete",
      action: handleRequest({
        DELETE: async ({ request }) => {
          for (const id of await request.json() as number[]) await deleteGenre(id);
          return null;
        }
      }),
    },
    {
      path: ":id",
      action: handleRequest({
        POST: async ({ params: { id }, request }) => {
          const form = await request.formData();
          const genreName = form.get("genreName") as string ?? "";
          await updateGenre(+id!!, { genreName });
          return null;
        },
        DELETE: async ({ params: { id } }) => {
          await deleteGenre(+id!!);
          return null;
        }
      }),
    },
  ],
} satisfies RouteObject;
