import { redirect, RouteObject } from "react-router-dom";
import { logout } from "../../services/auth.js";
import { PageErrorBoundary } from "../../pages/dashboard/PageErrorBoundary.js";

export const logoutRoute: RouteObject = {
  path: "/logout",
  loader: logoutLoader,
  ErrorBoundary: PageErrorBoundary,
};

async function logoutLoader() {
  await logout();
  throw redirect("/login");
}
