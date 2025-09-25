import { RouteObject, useFetcher, useLoaderData } from "react-router-dom";
import { getAlbums, takeDownAlbum } from "./rest.js";
import { queryDataFromSearchParams } from "@app/utils/query";
import { Album } from "./types.js";
import { client } from "@app/feature";
import { HeaderLayout } from "@app/layout/header";
import { ClearQueryButton, PageSwitcher, Searchbox, SortableColumnHeader } from "@app/component/query";
import { Cell, ColumnHeader, Row, Table } from "@app/component/table";
import classNames from "classnames/bind";
import styles from "./styles.module.css";
import { useEffect, useState } from "react";
import { toggleElement } from "@app/utils/arrays";
import { MultipartButton } from "@app/component/button";
import { handleRequest } from "@app/utils/handleRequest";
import { Moment } from "@app/component/value";

const cx = classNames.bind(styles);

export const albumsRoutes: RouteObject[] = [
    {
        path: "/manage/albums",
        loader: ({ request }) => getAlbums(queryDataFromSearchParams(new URL(request.url).searchParams)),
        children: [
            {
                path: "bulk/take-down",
                action: handleRequest({
                    POST: async ({ request }) => {
                        const { ids } = await request.json() as { ids: readonly number[] };
                        await Promise.all(ids.map(id => takeDownAlbum(id)));
                        return null;
                    }
                })
            }
        ],
        Component: () => {
            const fetcher = useFetcher();
            const data = useLoaderData() as client.Paged<client.Id<Album>>;
            const [selected, setSelected] = useState<readonly number[]>([]);
            const [loading, setLoading] = useState(false);

            useEffect(() => {
                setSelected([]);
                setLoading(false);
            }, [data]);

            return <HeaderLayout
                start={selected.length == 0
                    ? <>
                        <Searchbox />
                        <PageSwitcher />
                        <ClearQueryButton />
                    </>
                    : <>
                        <MultipartButton icon="clear" label="Clear" disabled={loading} onClick={() => setSelected([])} />
                        <span>{selected.length} albums selected</span>
                    </>
                }
                end={selected.length == 0
                    ? <></>
                    : <>
                        <MultipartButton
                            icon="flag"
                            label="Issue take down"
                            disabled={loading}
                            onClick={() => fetcher.submit({ ids: selected }, { action: "bulk/take-down", method: "POST", encType: "application/json" })} />
                    </>
                }>
                <Table
                    fullWidth
                    columnHeaders={<>
                        <SortableColumnHeader name="id" span={2}>#</SortableColumnHeader>
                        <SortableColumnHeader name="title">Album title</SortableColumnHeader>
                        <SortableColumnHeader name="releaseDate">Release Date</SortableColumnHeader>
                        <ColumnHeader label="Tracks" />
                        <ColumnHeader label="Views" />
                    </>}
                    columnSpec={<>
                        <col width={80} />
                        <col width={32} />
                        <col style={{ minWidth: 200 }} />
                        <col width={200} />
                        <col width={80} />
                        <col width={80} />
                    </>}>
                    {data.content.map(album => <Row key={album.id}>
                        <Cell center><span>{album.id}</span></Cell>
                        <Cell>
                            <div className={cx("album-or-song-image")}>
                                <img src={album.coverImage} alt={album.title} />
                                <input type="checkbox" checked={selected.includes(album.id)} onChange={() => setSelected(toggleElement(album.id, selected))} />
                            </div>
                        </Cell>
                        <Cell><span>{album.title}</span></Cell>
                        <Cell><span><Moment utc={Date.parse(album.releaseDate)} /></span></Cell>
                        <Cell><span>{album.songs.length}</span></Cell>
                        <Cell><span>{album.songs.map(s => s.views).reduce((a, b) => a + b, 0)}</span></Cell>
                    </Row>)}
                </Table>
            </HeaderLayout>;
        }
    }
];