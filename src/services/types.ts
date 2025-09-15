export enum SortOrder {
  Ascending = "asc",
  Descending = "desc",
}

export type Id<T> = T & { readonly id: number };

export interface Wrapped<T> {
  readonly code: number;
  readonly data: T;
}

export interface Timestamped {
  readonly createdAt: string;
  readonly updatedAt: string;
}

export interface Pager {
  readonly page?: number;
  readonly size?: number;
}

export interface Sorter<S> {
  readonly sortBy?: S;
  readonly sortOrder?: SortOrder;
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

export interface User extends Timestamped {
  readonly firstName: string;
  readonly lastName: string;
  readonly email: string;
  readonly profileImage: string | null;
  readonly bio: string | null;
  readonly status: UserStatus;
  readonly roles: Id<UserRole>[];
  readonly albums: Id<Album>[];
}

export interface UserUpdateInfo {
  readonly firstName: string;
  readonly lastName: string;
  readonly profileImage: string;
  readonly bio: string;
}

export enum UserStatus {
  Verify = "VERIFY",
  Active = "ACTIVE",
  Blocked = "BLOCKED",
}

export interface UserRole {
  readonly roleName: string;
}

export interface Genre {
  readonly genreName: string;
}

export interface Banner {
  readonly title: string;
  readonly imageUrl: string | null;
}

export interface BannerCreateOrUpdateInfo {
  readonly title: string;
}

export interface SubscriptionPlan extends Timestamped {
  readonly planName: string;
  readonly price: number;
  readonly durationDay: number;
  readonly description: string;
}

export interface SubscriptionPlanCreateInfo {
  readonly planName: string;
  readonly price: number;
  readonly durationDay: number;
  readonly description: string;
}

export interface Song extends Timestamped {
  readonly title: string;
  readonly duration: unknown;
  readonly songUrl: string;
  readonly views: number;
  readonly genres: Id<Genre>[];
}

export interface Album extends Timestamped {
  readonly title: string;
  readonly releaseDate: string;
  readonly coverImage: string;
  readonly type: AlbumType;
  readonly songs: Id<Song>[] | null;
}

export enum AlbumType {
  Free = "FREE",
  Premium = "Premium",
}
