export enum SortOrder {
  Ascending = "asc",
  Descending = "desc",
}

export type Id<T> = T & { readonly id: number };

export interface Wrapped<T> {
  readonly code: number;
  readonly data: T;
}

export interface Paged<E> {
  readonly content: readonly E[];
  readonly empty: boolean;
  readonly first: boolean;
  readonly last: boolean;
  readonly number: number;
  readonly numberOfElements: number;
  readonly pageable: unknown;
  readonly size: number;
  readonly sort: unknown;
  readonly totalElements: number;
  readonly totalPages: number;
}

export interface Genre {
  readonly genreName: string;
}

export interface Banner {
  readonly title: string;
  readonly imageUrl: string;
}

export interface BannerCreateOrUpdateInfo {
  readonly title: string;
}