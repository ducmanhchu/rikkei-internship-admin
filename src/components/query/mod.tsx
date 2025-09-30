import { IconButton, MultipartButton, TextButton } from "@app/component/button";
import { Input } from "@app/component/input";
import { useLoaderData, useSearchParams } from "react-router-dom";
import styles from "./styles.module.css";
import classNames from "classnames/bind";
import { client } from "@app/feature";
import React, { useEffect, useState } from "react";
import { Popover } from "@app/component/popover";
import { ColumnHeader } from "@app/component/table";
import { QueryData, queryDataFromSearchParams } from "@app/utils/query";

const cx = classNames.bind(styles);

type UsePagedQuery = [QueryData & { readonly totalPages: number }, (data: Partial<QueryData>) => void];

/**
 * Only use this if the loader data returns `client.Paged`.
 */
export function usePagedQuery(): UsePagedQuery {
    const [searchParams, setSearchParams] = useSearchParams();
    const { totalPages } = useLoaderData() as client.Paged<unknown>;

    return [
        { ...queryDataFromSearchParams(searchParams), totalPages },
        ({ keyword, page, sortBy, sortOrder }) => setSearchParams(params => {
            if (keyword !== undefined) (keyword === null ? params.delete : params.set).bind(params)("q", keyword ?? undefined);
            if (page !== undefined) params.set("page", `${page}`);
            if (sortBy !== undefined) (sortBy === null ? params.delete : params.set).bind(params)("sort", sortBy ?? undefined);
            if (sortOrder !== undefined) (sortOrder === null ? params.delete : params.set).bind(params)("order", sortOrder ?? undefined);
            return params;
        })
    ];
}

export function Searchbox({ disabled }: { disabled?: boolean }) {
    const [query, setQuery] = usePagedQuery();
    const [keyword, setKeyword] = useState(query.keyword);
    useEffect(() => { setKeyword(query.keyword) }, [query.keyword]);

    return <form className={cx("searchbox")} onSubmit={e => {
        e.preventDefault();
        setQuery({ keyword });
    }}>
        <Input
            type="search"
            placeholder="Search..."
            value={keyword ?? ""}
            disabled={disabled}
            onInput={e => setKeyword(e.currentTarget.value.length > 0 ? e.currentTarget.value : null)} />
        <IconButton type="submit" disabled={disabled}>search</IconButton>
    </form>;
}

export function PageSwitcher({ disabled }: { disabled?: boolean }) {
    const [query, setQuery] = usePagedQuery();
    const [page, setPage] = useState(query.page);
    useEffect(() => { setPage(query.page) }, [query.page]);

    return <>
        <IconButton
            disabled={disabled || query.page <= 0}
            onClick={() => setQuery({ page: query.page - 1 })}>arrow_left</IconButton>
        <TextButton style={{ anchorName: "--page-button" }} popoverTarget="page-popover">Page {query.page + 1} of {query.totalPages}</TextButton>
        <Popover id="page-popover" classes={[cx("page-popover")]} style={{ positionAnchor: "--page-button" }}>
            <form className={cx("content")} onSubmit={e => {
                e.preventDefault();
                setQuery({ page });
            }}>
                <Input
                    type="number"
                    label="Page number"
                    value={page + 1}
                    min={1}
                    max={query.totalPages}
                    onInput={e => setPage(e.currentTarget.valueAsNumber - 1)} />
                <MultipartButton type="submit" label="Go to page" />
            </form>
        </Popover>
        <IconButton
            disabled={disabled || query.page >= query.totalPages - 1}
            onClick={() => setQuery({ page: query.page + 1 })}>arrow_right</IconButton>
    </>;
}

export function SortableColumnHeader({ name, span, children }: React.PropsWithChildren<{ name: string, span?: number }>) {
    const [query, setQuery] = usePagedQuery();

    return <ColumnHeader
        icon={query.sortBy != name ? "sort" : query.sortOrder == "asc" ? "arrow_drop_up" : query.sortOrder == "desc" ? "arrow_drop_down" : "sort"}
        label={children}
        span={span}
        onClick={() => {
            if (query.sortBy != name || query.sortOrder == null) setQuery({ sortBy: name, sortOrder: "asc" });
            else setQuery({ sortOrder: query.sortOrder == "asc" ? "desc" : "asc" });
        }} />
}

export function ClearQueryButton({ disabled }: { disabled?: boolean }) {
    const [query, setQuery] = usePagedQuery();
    const hasQuery = query.keyword != null || query.sortBy != null || query.sortOrder != null;
    return hasQuery
        ? <MultipartButton
            label="Clear query"
            icon="clear"
            disabled={disabled}
            onClick={() => setQuery({ keyword: null, sortBy: null, sortOrder: null })} />
        : null;
}