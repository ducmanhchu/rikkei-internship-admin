import { createBrowserRouter } from "react-router-dom";
import { dashboardRoute } from "./dashboard/index";

/**
 * @type {import("react-router-dom").RouteObject[]}
 */
export const routes = [
  dashboardRoute
];

export const router = createBrowserRouter(routes);