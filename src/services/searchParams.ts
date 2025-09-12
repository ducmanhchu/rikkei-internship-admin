import { Pager, Sorter, SortOrder } from "./types.js";

export function sorterFromSearchParams<S>(params: URLSearchParams): Sorter<S> {
  const sortBy = params.get("sortBy") as S ?? undefined;
  const sortOrder = params.get("sortDir") as SortOrder ?? undefined;
  return { sortBy, sortOrder };
}

export function pagerFromSearchParams(params: URLSearchParams): Pager {
  const page = params.has("page") ? Number(params.get("page")) : undefined;
  const size = params.has("size") ? Number(params.get("size")) : undefined;
  return { page, size };
}