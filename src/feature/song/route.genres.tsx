import { ClearQueryButton, PageSwitcher, Searchbox, SortableColumnHeader } from "@app/component/query";
import { HeaderLayout } from "@app/layout/header";
import { Form, RouteObject, useFetcher, useLoaderData, useNavigate } from "react-router-dom";
import { createGenre, deleteGenre, getGenres, getGenresSongStats, getGenresViewStats, updateGenre, uploadGenreImage } from "./rest.js";
import { queryDataFromSearchParams } from "@app/utils/query";
import { handleRequest } from "@app/utils/handleRequest";
import { MultipartButton } from "@app/component/button";
import { Popover } from "@app/component/popover";
import styles from "./styles.module.css";
import classNames from "classnames/bind";
import { Input } from "@app/component/input";
import { useState, useEffect } from "react";
import { Genre, GenreQueryResult } from "./types.js";
import { client } from "@app/feature";
import { Cell, ColumnHeader, Row, Table } from "@app/component/table";
import { toggleElement } from "@app/utils/arrays";
import { GraphContainer, GraphDataEntry, GraphLegends, PieGraph } from "@app/component/graph";
import { PeriodicLoad } from "@app/component/lazy";

const cx = classNames.bind(styles);

export const genresRoutes: RouteObject[] = [
    {
        path: "/manage/genres",
        loader: ({ request }) => getGenres(queryDataFromSearchParams(new URL(request.url).searchParams)),
        action: handleRequest({
            POST: async ({ request }) => {
                const data = await request.formData();
                const name = data.get("name") as string;
                const image = data.get("image") as File;
                if (name == null) throw new Response(JSON.stringify({ data: "name is empty" }), { status: 400 });
                return await createGenre({ genreName: name, genreImage: image });
            }
        }),
        children: [
            {
                path: ":id",
                action: handleRequest({
                    POST: async ({ params: { id }, request }) => {
                        const data = await request.formData();
                        const name = data.get("name") as string;
                        const image = data.get("image") as File;
                        if (name == null) throw new Response(JSON.stringify({ data: "name is empty" }), { status: 400 });
                        await updateGenre(+id!, { genreName: name });
                        if (image != null) await uploadGenreImage(+id!, image);
                        return null;
                    },
                    DELETE: async ({ params: { id } }) => {
                        return await deleteGenre(+id!);
                    }
                })
            },
            {
                path: "bulk",
                action: handleRequest({
                    DELETE: async ({ request }) => {
                        const { ids } = await request.json() as { ids: number[] };
                        await Promise.all(ids.map(id => deleteGenre(id)));
                        return null;
                    }
                })
            }
        ],
        Component: () => {
            const fetcher = useFetcher();
            const data = useLoaderData() as client.Paged<client.Id<GenreQueryResult>>;
            const [loading, setLoading] = useState(false);
            const [newName, setNewName] = useState("");
            const [selected, setSelected] = useState<readonly number[]>([]);
            const newValid = newName.length > 0;

            useEffect(() => {
                setNewName("");
                setLoading(false);
                setSelected([]);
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
                        <span>{selected.length} genres selected</span>
                    </>
                }
                end={selected.length == 0
                    ? <>
                        <MultipartButton
                            icon="add"
                            label="Add new genre"
                            popoverTarget="genre-popover"
                            style={{ anchorName: "--genre-button" }} />

                        <Popover id="genre-popover" classes={[cx("genre-popover")]} style={{ positionAnchor: "--genre-button" }}>
                            <Form className={cx("content")} method="POST" encType="multipart/form-data" navigate={false} onSubmit={() => setLoading(true)}>
                                <Input
                                    name="name"
                                    label="Genre name"
                                    value={newName}
                                    onInput={e => setNewName(e.currentTarget.value)}
                                    disabled={loading} />
                                <Input
                                    name="image"
                                    label="Genre cover image"
                                    type="file"
                                    disabled={loading} />
                                <MultipartButton
                                    autoCollapse={false}
                                    type="submit"
                                    icon="check"
                                    label="Confirm"
                                    disabled={loading || !newValid} />
                            </Form>
                        </Popover>
                    </>
                    : <>
                        <MultipartButton icon="delete" label="Delete" disabled={loading} onClick={() => {
                            fetcher.submit({ ids: selected }, { encType: "application/json", action: "bulk", method: "DELETE" });
                            setLoading(true);
                        }} />
                    </>
                }>
                <Table
                    fullWidth
                    columnHeaders={<>
                        <SortableColumnHeader name="id" span={2}>#</SortableColumnHeader>
                        <SortableColumnHeader name="genreName">Genre name</SortableColumnHeader>
                        <ColumnHeader label="Views" />
                    </>}
                    columnSpec={<>
                        <col width={80} />
                        <col width={32} style={{ minWidth: 32 }} />
                        <col />
                        <col width={120} style={{ minWidth: 120 }} />
                    </>}>
                    {data.content.map(genre => <Row key={genre.id}>
                        <Cell center><span>{genre.id}</span></Cell>
                        <Cell>
                            <div className={cx("album-or-song-image")}>
                                <img src={genre.genreUrl} alt={genre.genreName} />
                                <input type="checkbox" checked={selected.includes(genre.id)} onChange={() => setSelected(toggleElement(genre.id, selected))} />
                            </div>
                        </Cell>
                        <Cell>
                            <button
                                style={{
                                    anchorName: `--genre-${genre.id}`,
                                    WebkitAppearance: "none",
                                    appearance: "none",
                                    border: 0,
                                    background: "transparent",
                                    textAlign: "left",
                                    padding: "0 12px",
                                    height: "32px"
                                }}
                                popoverTarget={`genre-popover-${genre.id}`}
                                children={genre.genreName}
                            />
                            <Popover
                                id={`genre-popover-${genre.id}`}
                                style={{
                                    positionAnchor: `--genre-${genre.id}`,
                                    left: "anchor(left)",
                                    top: "anchor(bottom)",
                                    width: 300
                                }}
                                children={<GenreUpdateForm genre={genre} />}
                            />
                        </Cell>
                        <Cell><span>{genre.views ?? 0}</span></Cell>
                    </Row>)}
                </Table>
            </HeaderLayout >;
        }
    }
];

function GenreUpdateForm({ genre }: { genre: client.Id<Genre> }) {
    const [newName, setNewName] = useState(genre.genreName);
    const [loading, setLoading] = useState(false);
    const newValid = newName.length > 0;

    useEffect(() => {
        setNewName(genre.genreName);
        setLoading(false);
    }, [genre]);

    return <Form
        style={{
            display: "flex",
            flexDirection: "column",
            gap: 8
        }}
        className={cx("content")}
        action={`${genre.id}`}
        method="POST"
        encType="multipart/form-data"
        navigate={false}
        onSubmit={() => setLoading(true)}
    >
        <Input
            name="name"
            label="Genre name"
            value={newName}
            onInput={e => setNewName(e.currentTarget.value)}
            disabled={loading} />
        <Input
            name="image"
            label="Genre cover image"
            type="file"
            disabled={loading} />
        <MultipartButton
            autoCollapse={false}
            type="submit"
            icon="check"
            label="Confirm"
            disabled={loading || !newValid} />
    </Form>;
}

export const genreStatRoute: RouteObject = {
    path: "/stats/genres",
    Component: () => {
        const navigate = useNavigate();

        return <PeriodicLoad
            factory={() => Promise.all([getGenresSongStats(), getGenresViewStats()])}
            loaded={([songs, views]) => {
                const songsGraph = songs.map(({ name, value }) => ({ label: name, value }) satisfies GraphDataEntry);
                const viewsGraph = views.map(({ name, value }) => ({ label: name, value }) satisfies GraphDataEntry);

                return <HeaderLayout
                    start={<>
                        <MultipartButton icon="arrow_back" label="Back" onClick={() => navigate(-1)} />
                        <span>Genre stats</span>
                    </>}>
                    <div style={{
                        padding: "8px",
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(400px, 1fr))",
                        gridAutoRows: "400px",
                        gap: "8px"
                    }}>
                        <GraphContainer
                            title="Portion by songs"
                            graph={<PieGraph data={songsGraph} />}
                            legends={<GraphLegends series={songsGraph} />} />
                        <GraphContainer
                            title="Portion by views"
                            graph={<PieGraph data={viewsGraph} />}
                            legends={<GraphLegends series={viewsGraph} />} />
                    </div>
                </HeaderLayout>;
            }}
        />;
    }
};