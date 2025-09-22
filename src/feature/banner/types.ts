export interface BannerQueryResult {
    readonly title: string;
    readonly imageUrl: string | null;
}

export interface BannerCreateUpdateOptions {
    readonly title: string;
}