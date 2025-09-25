import { RouteObject } from "react-router-dom";
import { genresRoutes, genreStatRoute } from "./route.genres.js";
import { albumsRoutes } from "./route.albums.js";
import { songsRoute } from "./route.songs.js";

export const manageSongsRoutes: RouteObject[] = [
    ...genresRoutes,
    ...albumsRoutes,
    ...songsRoute
];

export const songStatsRoutes: RouteObject[] = [
    genreStatRoute
];