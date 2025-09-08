import { redirect, RouteObject } from "react-router-dom";
import { logout } from "../../services/auth.js";

export const logoutRoute: RouteObject = {
  path: "/logout",
  loader: logoutLoader,
};

async function logoutLoader() {
  await logout();
  throw redirect("/login");
}
