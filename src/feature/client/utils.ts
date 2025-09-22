import { ResponseWrapper } from "./types.js";

export const base = new URL("http://localhost:8080/api/v1/");

export async function apiFetch<T>(
    path: string,
    {
        method = "GET",
        headers = {},
        signal,
        search = {},
        body,
    }: {
        method?: string,
        headers?: Record<string, string>,
        signal?: AbortSignal,
        search?: URLSearchParams | Record<string, string | null>,
        body?: unknown
    } = {}
): Promise<T> {
    const url = new URL(path, base);

    if (search instanceof URLSearchParams) {
        search.forEach((val, key) => url.searchParams.set(key, val));
    } else {
        Object.entries(search).forEach(([key, val]) => {
            if (val != null) url.searchParams.set(key, val);
        });
    }

    const response = await fetch(url, {
        method,
        signal,
        headers: { ...headersForBody(body), ...headers },
        body: bodyToBodyInit(body),
    });

    if (!response.ok) throw await response.json();
    return (await response.json() as ResponseWrapper<T>).data;
}

function headersForBody(body: unknown): Record<string, string> {
    if (body instanceof FormData) return {};
    if (body instanceof Blob) return { "Content-Type": body.type };
    return { "Content-Type": "application/json; charset=UTF-8" };
}

function bodyToBodyInit(body: unknown): BodyInit | undefined {
    if (body == undefined) return undefined;
    if (body instanceof FormData || body instanceof Blob) return body;
    return JSON.stringify(body);
}