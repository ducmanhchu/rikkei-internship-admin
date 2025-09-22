export interface QueryData {
    readonly keyword: string | null;
    readonly sortBy: string | null;
    readonly sortOrder: "asc" | "desc" | null;
    readonly page: number;
}

export function queryDataFromSearchParams(searchParams: URLSearchParams): QueryData {
    return {
        keyword: searchParams.get("q"),
        page: searchParams.has("page") ? +searchParams.get("page")! : 0,
        sortBy: searchParams.get("sort"),
        sortOrder: searchParams.get("order") as "asc" | "desc" | null
    };
}