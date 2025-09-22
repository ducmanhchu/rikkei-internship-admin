import { RouteObject } from "react-router-dom";
import { genresRoutes } from "./route.genres.js";
import { albumsRoutes } from "./route.albums.js";
import { songsRoute } from "./route.songs.js";

export const manageSongsRoutes = [
    ...genresRoutes,
    ...albumsRoutes,
    ...songsRoute
] satisfies RouteObject[];