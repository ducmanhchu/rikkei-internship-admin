import classNames from "classnames/bind";
import { Form, redirect, RouteObject, useRouteError } from "react-router-dom";
import styles from "./styles.module.css";
import { MultipartButton } from "@app/component/button";
import { handleRequest } from "@app/utils/handleRequest";
import { Input } from "@app/component/input";
import { store } from "@app/redux";
import { loginThunk, logoutThunk } from "./redux.js";
import { ResponseWrapper } from "../client/types.js";
import { getAccessToken } from "./utils.js";

const cx = classNames.bind(styles);

export const routes = [
    {
        path: "/login",
        element: <LoginPage />,
        errorElement: <LoginPage />,
        action: handleRequest({
            POST: async ({ request }) => {
                const ref = new URL(request.url).searchParams.get("ref") ?? "/";
                const form = await request.formData();
                const email = form.get("email");
                const password = form.get("password");
                if (typeof email != "string") throw new Response(JSON.stringify({ data: "Email or password is empty" }), { status: 400 });
                if (typeof password != "string") throw new Response(JSON.stringify({ data: "Email or password is empty" }), { status: 400 });
                await store.dispatch(loginThunk({ email, password })).unwrap();
                throw redirect(ref);
            }
        })
    },
    {
        path: "/logout",
        element: <>Logging out...</>,
        loader: async ({ request }) => {
            const ref = new URL(request.url).searchParams.get("ref");
            const token = getAccessToken();

            if (token != null) {
                try {
                    await store.dispatch(logoutThunk(token)).unwrap();
                } catch (e) {
                    console.error(e);
                    // we assume user is logged out anyways
                }
            }

            const nextUrl = new URL("/login", request.url);
            if (ref != null) nextUrl.searchParams.set("ref", ref);
            throw redirect(nextUrl.toString());
        }
    }
] satisfies RouteObject[];

function LoginPage() {
    const error = useRouteError() as Error | ResponseWrapper<string> | null;

    return <div className={cx("login")}>
        <div className={cx("container")}>
            <h1>Login</h1>
            <p>Login to admin's control panel</p>
            <Form method="POST">
                <Input type="email" name="email" label="Email address" supporting={Error.isError(error) ? error.message : error?.data} />
                <Input type="password" name="password" label="Password" supporting={Error.isError(error) ? error.message : error?.data} />
                <MultipartButton
                    autoCollapse={false}
                    type="submit"
                    icon="login"
                    label="Login" />
            </Form>
        </div>
    </div>;
}