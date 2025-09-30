import { auth, client } from "@app/feature";
import { User, UserQueryResult, UserStatusStatsResult, UserStatus } from "./types.js";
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

export async function getUserStatusStats(status: UserStatus) {
    return (await client.apiFetch<{ total: number }>("user/status-stats", {
        method: "GET",
        headers: {
            ...auth.getAccessTokenHeaderOrRedirect("/login")
        },
        search: {
            status: status.toLocaleLowerCase() // TODO: somehow backend is expecting lowercase name
        }
    })).total;
}

export async function getAllUserStatusStats(): Promise<UserStatusStatsResult> {
    const statuses = ["ACTIVE", "BLOCKED", "VERIFY"] satisfies UserStatus[];
    const entries = await Promise.all(statuses.map(async status => [status, await getUserStatusStats(status)] as [UserStatus, number]));
    return Object.fromEntries(entries) as UserStatusStatsResult;
}