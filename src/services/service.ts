import { createContext } from "react";

export interface Service {
  queryGenres(options?: Partial<GenreQueryOptions>): Promise<GenreQueryResult>;
  getGenreById(id: number): Promise<Genre>;
  addGenre(info: GenreInfo): Promise<Genre>;
  updateGenre(entry: Genre): Promise<void>;
  deleteGenre(id: number): Promise<void>;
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
