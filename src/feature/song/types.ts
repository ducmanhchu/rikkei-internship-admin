import { client } from "@app/feature";

export interface Album {
    readonly title: string;
    readonly releaseDate: string;
    readonly coverImage: string;
    readonly songs: readonly Song[];
}

export interface AlbumQueryResult {
    readonly coverImage: string;
    readonly title: string;
    readonly artistName: string;
    readonly views: number | null;
    readonly releaseDate: string | null;
    readonly songs: readonly client.Id<SongQueryResult>[];
}

export interface AlbumCreateOptions {
    readonly title: string;
    readonly releaseDate: string;
    readonly coverImage: string;
    readonly type: AlbumType;
}

export enum AlbumType {
    Free = "FREE",
    Premium = "PREMIUM"
}

export interface SongQueryResult {
    readonly title: string;
    readonly duration: number;
    readonly albumTitle: string;
    readonly artistName: string;
    readonly artistImage: string | null;
    readonly artistBio: string;
    readonly songUrl: string;
    readonly songImgUrl: string;
    readonly views: number;
    readonly genres: readonly Genre[];
}

export interface Song {
    readonly title: string | null;
    readonly duration: number;
    readonly views: number;
    readonly artistName: string;
    readonly artistImage: string | null;
    readonly artistBio: string | null;
    readonly albumTitle: string;
    readonly AlbumImage: string | null; // TODO:
    readonly coverArtUrl: string | null;
    readonly songUrl: string;
}

export interface SongCreateOptions {
    readonly title: string;
    readonly duration: number;
    readonly songUrl: string;
}

export interface Genre {
    readonly genreName: string;
    readonly genreUrl: string;
}

export interface GenreCreateOptions {
    readonly genreName: string;
    readonly genreImage?: File;
}

export interface GenreUpdateOptions {
    readonly genreName: string;
}

export interface GenreQueryResult {
    readonly genreName: string;
    readonly genreUrl: string;
    readonly views: number;
}

export interface GenreStatResult {
    readonly name: string;
    readonly value: number;
}