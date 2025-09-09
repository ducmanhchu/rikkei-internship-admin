import { ActionFunctionArgs, LoaderFunctionArgs, redirect, RouteObject } from "react-router-dom";
import { AddGenre } from "../../pages/dashboard/manage/genres/AddGenre.js";
import { EditGenre } from "../../pages/dashboard/manage/genres/EditGenre.js";
import { Genres } from "../../pages/dashboard/manage/genres/Genres.js";
import { addGenre, deleteGenre, GenreCreateData, GenreInfo, getGenreById, getGenres, updateGenre } from "../../services/admin.js";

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

async function genreEditLoader({ params: { id } }: LoaderFunctionArgs): Promise<GenreInfo> {
  return await getGenreById(+id!!)
}

function formToCreateData(data: FormData): GenreCreateData {
  const genreName = data.get("genreName") as string ?? "";
  return { genreName };
}

async function genreEditAction({ params: { id }, request }: ActionFunctionArgs): Promise<null> {
  switch (request.method) {
    case "POST":
      await updateGenre(+id!!, formToCreateData(await request.formData()));
      throw redirect("..");
    case "DELETE":
      await deleteGenre(+id!!);
      throw redirect("..");
    default: throw new Error(`Unsupported method: ${request.method}`);
  }
}

async function genreAddAction({ request }: ActionFunctionArgs): Promise<null> {
  switch (request.method) {
    case "POST":
      await addGenre(formToCreateData(await request.formData()));
      throw redirect("..");
    default: throw new Error(`Unsupported method: ${request.method}`);
  }
}
