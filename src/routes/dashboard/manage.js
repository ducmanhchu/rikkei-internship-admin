import { Genres } from "../../pages/dashboard/manage/Genres";
import { EditGenre } from "../../pages/dashboard/manage/EditGenre";
import { Manage } from "../../pages/dashboard/manage/Manage";
import { genresSlice } from "../../redux/genres";
import { store } from "../../redux/store";
import { AddGenre } from "../../pages/dashboard/manage/AddGenre";

/**
 * @type {import("react-router-dom").RouteObject}
 */
export const manageRoute = {
  path: "manage",
  label: "Manage",
  icon: "database",
  children: [
    { index: true, Component: Manage, label: "Manage", icon: "question_mark" },
    {
      path: "genres",
      label: "Genres",
      icon: "genres",
      children: [
        { index: true, Component: Genres },
        { path: "add", Component: AddGenre, label: "Add genre", hidden: true },
        {
          path: ":id",
          Component: EditGenre,
          label: ({ id }) => genresSlice.selectors.genreById(store.getState(), id)?.name ?? id,
          hidden: true
        }
      ]
    }
  ]
};