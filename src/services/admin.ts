import { redirect } from "react-router-dom";
import { getAuthTokenOrRedirect } from "./auth.js";
import { Album, Banner, BannerCreateOrUpdateInfo, Genre, Id, Paged, Pager, Song, Sorter, SubscriptionPlan, SubscriptionPlanCreateInfo, User, UserStatus, UserUpdateInfo, Wrapped } from "./types.js";
import { sorterToPageableParam } from "./searchParams.js";

const base = new URL("http://localhost:8080/api/v1/");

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
  params?: URLSearchParams | Record<string, string | number | undefined>;
  headers?: Record<string, string>,
  body?: any,
  rawBody?: BodyInit | null
}): Promise<ApiFetchResponse<T>> {
  const url = new URL(path, baseUrl);
  if (params instanceof URLSearchParams) params.forEach((val, key) => url.searchParams.append(key, val));
  else for (const key in params) if (params[key] != null) url.searchParams.append(key, String(params[key]));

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

function unwrapOk<T>(response: ApiFetchResponse<T>): T {
  if (!response.ok) throw new Error(response.error ?? response.status ?? `Error code ${response.code}`);
  return response.data;
}

export async function getGenres({
  keyword,
  pager: { page, size } = {},
  sorter = {}
}: {
  keyword?: string,
  pager?: Pager,
  sorter?: Sorter<"id" | "genreName">
}): Promise<Paged<Id<Genre>>> {
  return unwrapOk(await apiFetch<Wrapped<Paged<Id<Genre>>>>({
    path: "admin/genre",
    method: "GET",
    params: { keyword, page, size, sort: sorterToPageableParam("id", sorter) }
  })).data;
}

export async function addGenre(data: Genre) {
  unwrapOk(await apiFetch({ path: "admin/genre", method: "POST", body: data }));
}

export async function updateGenre(id: number, data: Genre) {
  unwrapOk(await apiFetch({ path: `admin/genre/${id}`, method: "PUT", body: data }));
}

export async function deleteGenre(id: number) {
  unwrapOk(await apiFetch({ path: `admin/genre/${id}`, method: "DELETE" }));
}

export async function getBanners({
  keyword: title,
  pager: { page, size } = {},
  sorter = {}
}: {
  keyword?: string,
  pager?: Pager,
  sorter?: Sorter<"id" | "title">
}) {
  return unwrapOk(await apiFetch<Wrapped<Paged<Banner>>>({
    path: "banner",
    method: "GET",
    params: { title, page, size, sort: sorterToPageableParam("id", sorter) }
  })).data;
}

export async function addBanner(info: BannerCreateOrUpdateInfo) {
  unwrapOk(await apiFetch({ path: `banner/create`, method: "POST", body: info }));
}

export async function updateBanner(id: number, info: BannerCreateOrUpdateInfo) {
  unwrapOk(await apiFetch({ path: `banner/update/${id}`, method: "PUT", body: info }));
}

export async function uploadBannerImage(id: number, data: File) {
  const form = new FormData();
  form.set("file", data);
  unwrapOk(await apiFetch({ path: `banner/image/${id}`, method: "POST", rawBody: form }));
}

export async function deleteBanner(id: number) {
  unwrapOk(await apiFetch({ path: `banner/delete/${id}`, method: "DELETE" }));
}

export async function getSubscriptionPlans() {
  return unwrapOk(await apiFetch<Wrapped<Id<SubscriptionPlan>[]>>({ path: "subscription-plans", method: "GET" })).data;
}

export async function addSubscriptionPlan(info: SubscriptionPlanCreateInfo) {
  unwrapOk(await apiFetch({ path: "subscription-plans", method: "POST", body: info }));
}

export async function deleteSubscriptionPlan(id: number) {
  unwrapOk(await apiFetch({ path: `subscription-plans/${id}`, method: "DELETE" }));
}

export async function getUsers() {
  return unwrapOk(await apiFetch<Wrapped<Id<User>[]>>({ path: "users/all", method: "GET" })).data;
}

export async function getLoggedInUser() {
  return unwrapOk(await apiFetch<Wrapped<Id<User>>>({ path: "users", method: "GET" })).data;
}

export async function uploadProfileImage(id: number, data: File) {
  const form = new FormData();
  form.set("file", data);
  // TODO: API route is weird
  // It should be obtaining user's own ID instead of asking client to pass its UID
  // otherwise one can just alter the image of someone else
  unwrapOk(await apiFetch({ path: `users/upload-image/${id}`, method: "POST", rawBody: form }));
}

export async function updateLoggedInUser(info: UserUpdateInfo) {
  unwrapOk(await apiFetch({ path: "users/profile", method: "PUT", body: info }));
}

export async function setUserStatus(id: number, status: UserStatus) {
  unwrapOk(await apiFetch({ path: `users/status/${id}`, method: "PUT", params: { userStatus: status } }));
}

export async function getAlbums({
  keyword: search,
  pager: { page, size } = {},
  sorter: { sortBy, sortOrder } = {}
}: {
  keyword?: string,
  pager?: Pager,
  sorter?: Sorter<"title" | "releaseDate" | "createdAt" | "updatedAt">
}) {
  return unwrapOk(await apiFetch<Wrapped<Paged<Id<Album>>>>({
    path: "albums",
    method: "GET",
    params: { search, page, size, sortBy, sortOrder }
  })).data;
}

export async function takeDownAlbum(id: number) {
  unwrapOk(await apiFetch({ path: `albums/report/${id}`, method: "DELETE" }));
}

export async function getSongs({
  keyword,
  pager: { page, size } = {},
  sorter = {}
}: {
  keyword?: string,
  pager?: Pager,
  sorter?: Sorter<"title" | "duration" | "views">
}) {
  return unwrapOk(await apiFetch<Wrapped<Paged<Id<Song>>>>({
    path: "song",
    method: "GET",
    params: { keyword, page, size, sort: sorterToPageableParam("id", sorter) }
  })).data;
}

export async function takeDownSong(id: number) {
  unwrapOk(await apiFetch({ path: `song/${id}/report`, method: "DELETE" }));
}
