import { redirect } from "react-router-dom";
import { getAuthTokenOrRedirect } from "./auth.js";

const base = new URL("http://localhost:8080/api/v1/admin/");

function apiUrl(
  path: string,
  params: URLSearchParams | Record<string, string> = {},
) {
  const out = new URL(path, base);

  if (params instanceof URLSearchParams) {
    params.forEach((val, key) => out.searchParams.append(key, val));
  } else {
    for (const key in params) out.searchParams.append(key, params[key]);
  }

  return out;
}

async function apiFetch<T>({ path, method = "get", params = {}, headers = {}, body }: {
  path: string;
  method?: string;
  params?: URLSearchParams | Record<string, string>;
  headers?: Record<string, string>,
  body?: any
}): Promise<ApiFetchResponse<T>> {
  const response = await fetch(apiUrl(path, params), {
    method,
    headers: {
      ...headers,
      "authorization": getAuthTokenOrRedirect(),
      "content-type": "application/json; charset=UTF-8"
    },
    body: body != null ? JSON.stringify(body) : null
  });

  if (!response.ok) {
    if (response.status == 401) throw redirect("/login");
    const { code, status, error } = await response.json();
    return { response, ok: false, code, status, error };
  }

  const { data } = await response.json();
  return { response, ok: true, data };
}

type ApiFetchResponse<T> =
  | { response: Response; ok: true; data: T; }
  | { response: Response; ok: false; code: number; status?: string; error?: string; };

export interface Genre extends GenreInfo {
  readonly id: number;
}

export interface GenreInfo {
  readonly genreName: string;
}

export interface GenreQueryData {
  readonly content: readonly Genre[];
  readonly last: boolean;
  readonly totalElements: number;
  readonly totalPages: number;
}

export interface GenreCreateData extends GenreInfo {}
export interface GenreUpdateData extends GenreCreateData {}

export async function getGenres(params: URLSearchParams): Promise<GenreQueryData> {
  const response = await apiFetch<GenreQueryData>({ path: "genre", method: "GET", params });
  if (!response.ok) throw new Error(response.error ?? response.status ?? `Error code ${response.code}`);
  return response.data;
}

export async function addGenre(data: GenreCreateData): Promise<void> {
  const response = await apiFetch({ path: "genre", method: "POST", body: data });
  if (!response.ok) throw new Error(response.error ?? response.status ?? `Error code ${response.code}`);
}

export async function getGenreById(id: number): Promise<GenreInfo> {
  // TODO: this one is quite important for editing
  // throw new Error("Not yet implemented");
  return { genreName: `TODO (${id})` };
}

export async function updateGenre(id: number, data: GenreUpdateData): Promise<void> {
  const response = await apiFetch({ path: `genre/${id}`, method: "PUT", body: data });
  if (!response.ok) throw new Error(response.error ?? response.status ?? `Error code ${response.code}`);
}

export async function deleteGenre(id: number): Promise<void> {
  const response = await apiFetch({ path: `genre/${id}`, method: "DELETE" });
  if (!response.ok) throw new Error(response.error ?? response.status ?? `Error code ${response.code}`);
}
