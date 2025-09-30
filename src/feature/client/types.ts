export interface ResponseWrapper<T> {
    readonly status: string; // TODO: this is an enum
    readonly code: number;
    readonly data: T;
}

/**
 * Special utility type to add `id` field to existing type.
 */
export type Id<T> = T & { readonly id: number };

export interface Paged<E> {
    readonly content: readonly E[];
    readonly empty: boolean;
    readonly first: boolean;
    readonly last: boolean;
    readonly number: number;
    readonly numberOfElements: number;
    readonly size: number;
    readonly totalElements: number;
    readonly totalPages: number;
}