import { redirect, RouteObject } from "react-router-dom";
import { AddGenre } from "../../pages/dashboard/manage/genres/AddGenre.js";
import { EditGenre } from "../../pages/dashboard/manage/genres/EditGenre.js";
import { Genres } from "../../pages/dashboard/manage/genres/Genres.js";
import { addGenre, deleteGenre, getGenreById, getGenres, updateGenre } from "../../services/admin.js";
import { Genre } from "../../services/types.js";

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
      action: async ({ request }) => {
        switch (request.method) {
          case "POST":
            await addGenre(formToCreateData(await request.formData()));
            throw redirect("..");
          default: throw new Error(`Unsupported method: ${request.method}`);
        }
      }
    },  
    {
      path: ":id",
      Component: EditGenre,
      loader: ({ params: { id } }) => getGenreById(+id!!),
      action: async ({ params: { id }, request }) => {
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
    },
  ],
};

function formToCreateData(data: FormData): Genre {
  const genreName = data.get("genreName") as string ?? "";
  return { genreName };
}
