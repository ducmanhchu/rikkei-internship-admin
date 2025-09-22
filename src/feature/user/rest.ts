import { auth, client } from "@app/feature";
import { User, UserQueryResult, UserStatus } from "./types.js";
import { QueryData } from "@app/utils/query";

export async function getLoggedInUser(): Promise<client.Id<User>> {
    return await client.apiFetch<client.Id<User>>("user", {
        method: "GET",
        headers: {
            ...auth.getAccessTokenHeaderOrRedirect("/login")
        }
    });
}

export async function getAllUsers({ keyword, page, sortBy, sortOrder }: QueryData) {
    return await client.apiFetch<client.Paged<client.Id<UserQueryResult>>>("user/all", {
        method: "GET",
        headers: {
            ...auth.getAccessTokenHeaderOrRedirect("/login")
        },
        search: {
            name: keyword,
            page: page != null ? `${page}` : null,
            sort: [sortBy, sortOrder].filter(v => v != null).join()
        }
    });
}

export async function changeUserStatus(id: number, status: UserStatus) {
    return await client.apiFetch<string>(`user/status/${id}`, {
        method: "PUT",
        headers: {
            ...auth.getAccessTokenHeaderOrRedirect("/login")
        },
        search: {
            value: status
        }
    });
}