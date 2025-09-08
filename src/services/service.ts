import { createContext } from "react";

export interface Service {
  queryBanners(options?: Partial<BannerQueryOptions>): Promise<BannerQueryResult>;
  getBannerById(id: number): Promise<Banner>;
  addBanner(info: BannerInfo): Promise<Banner>;
  updateBanner(entry: Banner): Promise<void>;
  deleteBanner(id: number): Promise<void>;

  queryGenres(options?: Partial<GenreQueryOptions>): Promise<GenreQueryResult>;
  getGenreById(id: number): Promise<Genre>;
  addGenre(info: GenreInfo): Promise<Genre>;
  updateGenre(entry: Genre): Promise<void>;
  deleteGenre(id: number): Promise<void>;
}

export interface Banner extends BannerInfo {
  readonly id: number;
}

export interface BannerInfo {
  readonly title: string;
  readonly description: string;
  readonly imageUrl: string;
  readonly destination: string;
}

export interface BannerQueryOptions {
  readonly keyword: string;
  readonly sort: SortBy;
  readonly page: number;
  readonly entriesPerPage: number;
}

export interface BannerQueryResult {
  readonly content: readonly Banner[];
  readonly pageCount: number;
}

export interface Genre extends GenreInfo {
  readonly id: number;
}

export interface GenreInfo {
  readonly name: string;
  readonly imageUrl: string;
}

export interface GenreQueryOptions {
  readonly keyword: string;
  readonly sort: SortBy;

  /**
   * Page number for pagination. Must be non-negative integer.
   */
  readonly page: number;

  /**
   * How many entries to obtain per page. Use `-1` to query all entries.
   */
  readonly entriesPerPage: number;
}

export interface GenreQueryResult {
  readonly content: readonly Genre[];
  readonly pageCount: number;
}

export enum SortBy {
  None = "none",
  Name = "name",
}

export const ServiceProvider = createContext<Service>(null!);
