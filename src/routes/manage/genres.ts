import { ActionFunctionArgs, LoaderFunctionArgs, redirect, RouteObject } from "react-router-dom";
import { AddGenre } from "../../pages/dashboard/manage/genres/AddGenre.js";
import { EditGenre } from "../../pages/dashboard/manage/genres/EditGenre.js";
import { Genres } from "../../pages/dashboard/manage/genres/Genres.js";
import { Genre, GenreQueryResult, SortBy } from "../../services/service.js";
import { service } from "../../services/index.js";

export const genresRoute: RouteObject = {
  path: "genres",
  children: [
    {
      index: true,
      Component: Genres,
      loader: genresLoader,
    },
    {
      path: "add",
      Component: AddGenre,
      action: genreAddAction
    },
    {
      path: ":id",
      Component: EditGenre,
      loader: genreEditLoader,
      action: genreEditAction
    },
  ],
};

async function genresLoader({ request }: LoaderFunctionArgs): Promise<GenreQueryResult> {
  const search = new URL(request.url).searchParams;
  const keyword = search.get("q") ?? "";
  const sort: SortBy = search.get("sort") as (SortBy | undefined) ?? SortBy.None;
  const banners = await service.queryGenres({ keyword, sort });
  return banners;
}

async function genreEditLoader({ params: { id } }: LoaderFunctionArgs): Promise<Genre> {
  return await service.getGenreById(+id!!);
}

async function genreEditAction({ params: { id }, request }: ActionFunctionArgs): Promise<null> {
  switch (request.method) {
    case "POST":
      const data = await request.formData();
      const name = data.get("name") as string ?? "";
      const imageUrl = data.get("imageUrl") as string ?? "";
      await service.updateGenre({ id: +id!!, name, imageUrl });
      return null;
    case "DELETE":
      await service.deleteGenre(+id!!);
      return null;
    default: throw new Error(`Unsupported method: ${request.method}`);
  }
}

async function genreAddAction({ request }: ActionFunctionArgs): Promise<Genre> {
  switch (request.method) {
    case "POST":
      const data = await request.formData();
      const name = data.get("name") as string ?? "";
      const imageUrl = data.get("imageUrl") as string ?? "";
      const { id } = await service.addGenre({ name, imageUrl });
      throw redirect(`../${id}`);
    default: throw new Error(`Unsupported method: ${request.method}`);
  }
}
