import { auth, client } from "@app/feature";
import { QueryData } from "@app/utils/query";
import { Album, AlbumCreateOptions, AlbumQueryResult, GenreCreateOptions, GenreQueryResult, GenreStatResult, GenreUpdateOptions, SongCreateOptions, SongQueryResult } from "./types.js";

export async function getGenres({ keyword, page, sortBy, sortOrder }: QueryData) {
    return await client.apiFetch<client.Paged<client.Id<GenreQueryResult>>>("genre", {
        method: "GET",
        search: {
            keyword,
            page: page != null ? `${page}` : null,
            sort: sortBy != null || sortOrder != null ? [sortBy ?? "id", sortOrder ?? "asc"].join() : null
        }
    });
}

export async function createGenre(options: GenreCreateOptions) {
    const body = new FormData();
    body.set("form", new Blob([JSON.stringify({ genreName: options.genreName })], { type: "application/json" }), "form.json");
    if (options.genreImage) body.set("file", options.genreImage);

    return await client.apiFetch<string>("genre/create", {
        method: "POST",
        headers: {
            ...auth.getAccessTokenHeaderOrRedirect("/login")
        },
        body
    });
}

export async function updateGenre(id: number, options: GenreUpdateOptions) {
    await client.apiFetch<string>(`genre/${id}/update`, {
        method: "PUT",
        headers: {
            ...auth.getAccessTokenHeaderOrRedirect("/login")
        },
        body: options
    });
}

export async function uploadGenreImage(id: number, image: File) {
    const body = new FormData();
    body.set("file", image);

    await client.apiFetch<string>(`genre/${id}/upload-genre`, {
        method: "POST",
        headers: {
            ...auth.getAccessTokenHeaderOrRedirect("/login")
        },
        body
    });
}

export async function deleteGenre(id: number) {
    return await client.apiFetch<string>(`genre/${id}/delete`, {
        method: "DELETE",
        headers: {
            ...auth.getAccessTokenHeaderOrRedirect("/login")
        },
    });
}

export async function getGenresSongStats() {
    return await client.apiFetch<GenreStatResult[]>("genre/stat/song", {
        method: "GET",
        headers: {
            ...auth.getAccessTokenHeaderOrRedirect("/login")
        }
    });
}

export async function getGenresViewStats() {
    return await client.apiFetch<GenreStatResult[]>("genre/stat/view", {
        method: "GET",
        headers: {
            ...auth.getAccessTokenHeaderOrRedirect("/login")
        }
    });
}

export async function getAlbums({ keyword, page, sortBy, sortOrder }: QueryData) {
    return await client.apiFetch<client.Paged<client.Id<AlbumQueryResult>>>("album/all", {
        method: "GET",
        headers: {
            ...auth.getAccessTokenHeaderOrRedirect("/login")
        },
        search: {
            title: keyword,
            page: page != null ? `${page}` : null,
            sort: [sortBy, sortOrder].filter(v => v != null).join()
        }
    });
}

export async function getAlbumById(id: number) {
    return await client.apiFetch<client.Id<AlbumQueryResult>>(`album/${id}`, {
        method: "GET",
        headers: {
            ...auth.getAccessTokenHeaderOrRedirect("/login")
        },
    });
}

export async function getSongsInAlbum(id: number) {
    return await client.apiFetch<readonly client.Id<SongQueryResult>[]>(`song/album/${id}`, {
        method: "GET",
        headers: {
            ...auth.getAccessTokenHeaderOrRedirect("/login")
        }
    });
}

export async function createAlbum(options: AlbumCreateOptions) {
    return await client.apiFetch<Album>("album/create", {
        method: "POST",
        headers: {
            ...auth.getAccessTokenHeaderOrRedirect("/login")
        },
        body: options
    });
}

export async function takeDownAlbum(id: number) {
    return await client.apiFetch<string>(`album/${id}/report`, {
        method: "DELETE",
        headers: {
            ...auth.getAccessTokenHeaderOrRedirect("/login")
        }
    });
}

export async function getSongs({ keyword, page, sortBy, sortOrder }: QueryData) {
    return await client.apiFetch<client.Paged<client.Id<SongQueryResult>>>("song", {
        method: "GET",
        search: {
            title: keyword,
            page: page != null ? `${page}` : null,
            sort: [sortBy, sortOrder].filter(v => v != null).join()
        }
    });
}

export async function createSong(albumRef: client.Id<unknown>, options: SongCreateOptions) {
    return await client.apiFetch<unknown>(`song/album/${albumRef.id}`, {
        method: "POST",
        headers: {
            ...auth.getAccessTokenHeaderOrRedirect("/login")
        },
        body: options
    });
}

export async function takeDownSong(id: number) {
    return await client.apiFetch<string>(`song/${id}/report`, {
        method: "DELETE",
        headers: {
            ...auth.getAccessTokenHeaderOrRedirect("/login")
        }
    });
}
