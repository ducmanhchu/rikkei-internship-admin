import { auth, client } from "@app/feature";
import { PlanCreateOptions, SubscriptionPlan } from "./types.js";
import { QueryData } from "@app/utils/query";

export async function getAllPlans({ }: QueryData) {
    return await client.apiFetch<client.Id<SubscriptionPlan>[]>("subscription-plans", {
        method: "GET",
        headers: {
            ...auth.getAccessTokenHeaderOrRedirect("/login")
        }
    });
}

export async function createPlan(options: PlanCreateOptions) {
    return await client.apiFetch<client.Id<SubscriptionPlan>>("subscription-plans", {
        method: "POST",
        headers: {
            ...auth.getAccessTokenHeaderOrRedirect("/login")
        },
        body: options
    });
}

export async function deletePlan(id: number) {
    return await client.apiFetch<string>(`subscription-plans/${id}`, {
        method: "DELETE",
        headers: {
            ...auth.getAccessTokenHeaderOrRedirect("/login")
        }
    });
}