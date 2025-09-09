import { redirect } from "react-router-dom";
import { getAuthTokenOrRedirect } from "./auth.js";
import { Banner, BannerCreateOrUpdateInfo, Genre, Id, Paged, Wrapped } from "./types.js";

const base = new URL("http://localhost:8080/api/v1/admin/");

async function apiFetch<T>({
  path,
  baseUrl = base,
  method = "get",
  params = {},
  headers = {},
  body,
  rawBody = body != null ? JSON.stringify(body) : null
}: {
  path: string;
  baseUrl?: URL,
  method?: string;
  params?: URLSearchParams | Record<string, string>;
  headers?: Record<string, string>,
  body?: any,
  rawBody?: BodyInit | null
}): Promise<ApiFetchResponse<T>> {
  const url = new URL(path, baseUrl);
  if (params instanceof URLSearchParams) params.forEach((val, key) => url.searchParams.append(key, val));
  else for (const key in params) url.searchParams.append(key, params[key]);

  const response = await fetch(url, {
    method,
    headers: {
      ...headers,
      "authorization": getAuthTokenOrRedirect(),
      ...(body != null ? { "content-type": "application/json; charset=UTF-8" } : {})
    },
    body: rawBody
  });

  if (!response.ok) {
    if (response.status == 401) throw redirect("/login");
    const { code, status, error } = await response.json();
    return { response, ok: false, code, status, error };
  }

  const text = await response.text();
  let data;
  
  try {
    data = JSON.parse(text);
  } catch (e) {
    console.warn("JSON parse error (please check backend implementation)", e);
    data = text;
  }

  return { response, ok: true, data };
}

type ApiFetchResponse<T> =
  | { response: Response; ok: true; data: T; }
  | { response: Response; ok: false; code: number; status?: string; error?: string; };

export async function getGenres(params: URLSearchParams): Promise<Paged<Id<Genre>>> {
  const response = await apiFetch<Wrapped<Paged<Id<Genre>>>>({ path: "genre", method: "GET", params });
  if (!response.ok) throw new Error(response.error ?? response.status ?? `Error code ${response.code}`);
  return response.data.data;
}

export async function addGenre(data: Genre) {
  const response = await apiFetch({ path: "genre", method: "POST", body: data });
  if (!response.ok) throw new Error(response.error ?? response.status ?? `Error code ${response.code}`);
}

export async function getGenreById(id: number): Promise<Id<Genre>> {
  // TODO: this one is quite important for editing
  // throw new Error("Not yet implemented");
  return { id, genreName: `TODO (${id})` };
}

export async function updateGenre(id: number, data: Genre) {
  const response = await apiFetch({ path: `genre/${id}`, method: "PUT", body: data });
  if (!response.ok) throw new Error(response.error ?? response.status ?? `Error code ${response.code}`);
}

export async function deleteGenre(id: number) {
  const response = await apiFetch({ path: `genre/${id}`, method: "DELETE" });
  if (!response.ok) throw new Error(response.error ?? response.status ?? `Error code ${response.code}`);
}

export async function getBanners(params: URLSearchParams) {
  const response = await apiFetch<Paged<Banner>>({ path: "banner", baseUrl: new URL("http://localhost:8080/"), method: "GET", params });
  if (!response.ok) throw new Error(response.error ?? response.status ?? `Error code ${response.code}`);
  return response.data;
}

export async function addBanner(info: BannerCreateOrUpdateInfo) {
  const response = await apiFetch({ path: `banner/create`, baseUrl: new URL("http://localhost:8080/"), method: "POST", body: info });
  if (!response.ok) throw new Error(response.error ?? response.status ?? `Error code ${response.code}`);
}

export async function updateBanner(id: number, info: BannerCreateOrUpdateInfo) {
  const response = await apiFetch({ path: `banner/update/${id}`, baseUrl: new URL("http://localhost:8080"), method: "PUT", body: info });
  if (!response.ok) throw new Error(response.error ?? response.status ?? `Error code ${response.code}`);
}

export async function uploadBannerImage(id: number, data: File) {
  const form = new FormData();
  form.set("file", data);
  const response = await apiFetch({ path: `banner/image/${id}`, baseUrl: new URL("http://localhost:8080"), method: "POST", rawBody: form });
  if (!response.ok) throw new Error(response.error ?? response.status ?? `Error code ${response.code}`);
}

export async function deleteBanner(id: number) {
  const response = await apiFetch({ path: `banner/delete/${id}`, baseUrl: new URL("http://localhost:8080"), method: "DELETE" });
  if (!response.ok) throw new Error(response.error ?? response.status ?? `Error code ${response.code}`);
}
