import { client } from "@app/feature";
import { BannerCreateUpdateOptions, BannerQueryResult } from "./types.js";
import { QueryData } from "@app/utils/query";

export async function getBanners({ keyword, page, sortBy, sortOrder }: QueryData) {
    return await client.apiFetch<client.Paged<client.Id<BannerQueryResult>>>("banner", {
        method: "GET",
        search: {
            title: keyword,
            page: page != null ? `${page}` : null,
            sort: [sortBy, sortOrder].filter(v => v != null).join()
        }
    });
}

export async function createBanner(options: BannerCreateUpdateOptions, image?: File) {
    const body = new FormData();
    body.set("form", new Blob([JSON.stringify(options)], { type: "application/json" }));
    if (image != null) body.set("file", image);

    return await client.apiFetch<client.Id<BannerQueryResult>>("banner/create", {
        method: "POST",
        body: body
    });
}

export async function uploadBannerImage(id: number, image: File) {
    const form = new FormData();
    form.set("file", image);
    return await client.apiFetch<string>(`banner/${id}/upload-banner`, {
        method: "POST",
        body: form
    });
}

export async function updateBanner(id: number, options: BannerCreateUpdateOptions) {
    return await client.apiFetch<string>(`banner/${id}/update`, {
        method: "PUT",
        body: options
    });
}

export async function deleteBanner(id: number) {
    return await client.apiFetch<string>(`banner/${id}/delete`, {
        method: "DELETE"
    });
}