import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { login, logout, refresh } from "./rest.js";

export interface AuthState {
    readonly accessToken: string | null;
}

const key = "service-access-token";
const initialState: AuthState = { accessToken: localStorage.getItem(key) };

export const loginThunk = createAsyncThunk("auth/login", async (options: { email: string, password: string }, { rejectWithValue }) => {
    try {
        const jwt = await login(options);
        localStorage.setItem(key, jwt.accessToken);
        return jwt;
    } catch (e) {
        if (Error.isError(e)) throw e;
        return rejectWithValue(e);
    }
});

export const logoutThunk = createAsyncThunk("auth/logout", async (token: string) => {
    const response = await logout(token);
    localStorage.removeItem(key);
    return response;
});

export const refreshThunk = createAsyncThunk("auth/refresh", async (token: string) => {
    const jwt = await refresh(token);
    localStorage.setItem(key, jwt.accessToken);
    return jwt;
});

export const slice = createSlice({
    name: "auth",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(loginThunk.fulfilled, (state, { payload: { accessToken } }) => {
            state.accessToken = accessToken;
        });
        builder.addCase(logoutThunk.fulfilled, (state) => {
            state.accessToken = null;
        });
        builder.addCase(logoutThunk.rejected, (state, { meta: { arg: accessToken } }) => {
            if (state.accessToken != accessToken) return;
            state.accessToken = null;
        });
        builder.addCase(refreshThunk.fulfilled, (state, { payload: { accessToken } }) => {
            state.accessToken = accessToken;
        });
        builder.addCase(refreshThunk.rejected, (state, { meta: { arg: accessToken } }) => {
            if (state.accessToken != accessToken) return;
            state.accessToken = null;
        });
    },
    selectors: {
        accessToken: state => state.accessToken
    }
});