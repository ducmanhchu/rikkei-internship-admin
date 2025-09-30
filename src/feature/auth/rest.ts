import { client } from "@app/feature";

export interface JwtResponse {
    readonly accessToken: string;
    readonly type: "Bearer";
    readonly user: unknown;
    readonly roles: string[];
}

export async function login(options: { email: string, password: string }) {
    return await client.apiFetch<JwtResponse>("auth/login", { method: "POST", body: options });
}

// No register - this should be handled in user's page

export async function logout(token: string) {
    return await client.apiFetch<string>("auth/logout", { method: "POST", body: { token } });
}

export async function refresh(token: string) {
    return await client.apiFetch<JwtResponse>("auth/refresh", { method: "POST", body: { token } });
}