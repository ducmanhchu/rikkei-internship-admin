import { redirect, RouteObject } from "react-router-dom";
import { Login } from "../../pages/auth/Login.js";
import { login } from "../../services/auth.js";
import { PageErrorBoundary } from "../../pages/dashboard/PageErrorBoundary.js";

export const loginRoute: RouteObject = {
  path: "/login",
  Component: Login,
  ErrorBoundary: PageErrorBoundary,
  action: async ({ request }) => {
    const form = await request.formData();
    const email = form.get("Email") as string;
    const password = form.get("Password") as string;
    if (email == null || password == null) throw new Error("Form data must have both email and password");

    try {
      await login(email, password);
      throw redirect("/");
    } catch (e) {
      return e;
    }
  },
};
