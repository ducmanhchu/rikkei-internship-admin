import { auth, dashboard } from "@app/feature";
import { createBrowserRouter, RouteObject } from "react-router-dom";

export const routes = [
    ...auth.routes,
    ...dashboard.routes,
] satisfies RouteObject[];

export const router = createBrowserRouter(routes);