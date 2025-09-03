import { createBrowserRouter } from "react-router-dom";
import { dashboardRoute } from "./dashboard";

/**
 * @type {import("react-router-dom").RouteObject[]}
 */
export const routes = [
  dashboardRoute
];

export const router = createBrowserRouter(routes);