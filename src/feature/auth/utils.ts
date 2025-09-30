import { store } from "@app/redux";
import { slice } from "./redux.js";
import { redirect } from "react-router-dom";

export function getAccessToken(): string | null {
    return slice.selectors.accessToken(store.getState());
}

export function getAccessTokenHeaderOrRedirect(to: string): { Authorization: string } {
    const token = getAccessToken();
    if (token == null) throw redirect(to);
    return { Authorization: `Bearer ${token}` };
}