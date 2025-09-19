import { Cell, Row, Table } from "@app/component/table";
import { HeaderLayout } from "@app/layout/header";
import { Form, RouteObject, useFetcher, useLoaderData } from "react-router-dom";
import { createBanner, deleteBanner, getBanners, updateBanner, uploadBannerImage } from "./rest.js";
import { client } from "@app/feature";
import { BannerQueryResult } from "./types.js";
import { BannerEditor } from "./components.js";
import { MultipartButton } from "@app/component/button";
import { Popover } from "@app/component/popover";
import classNames from "classnames/bind";
import styles from "./styles.module.css";
import { Input } from "@app/component/input";
import { useEffect, useState } from "react";
import { handleRequest } from "@app/utils/handleRequest";
import { toggleElement } from "@app/utils/arrays";
import { ClearQueryButton, PageSwitcher, Searchbox, SortableColumnHeader } from "@app/component/query";
import { queryDataFromSearchParams } from "@app/utils/query";

const cx = classNames.bind(styles);

export const routes: RouteObject[] = [
    {
        path: "/manage/banners",
        loader: ({ request }) => getBanners(queryDataFromSearchParams(new URL(request.url).searchParams)),
        action: handleRequest({
            POST: async ({ request }) => {
                const data = await request.formData();
                const title = data.get("title") as string;
                const image = data.get("image") as File;
                if (title == null) throw new Response(JSON.stringify({ data: "title is empty" }), { status: 400 });

                const createResult = await createBanner({ title });
                if (image != null) await uploadBannerImage(createResult.id, image);
                return null;
            }
        }),
        children: [
            {
                path: ":id",
                action: handleRequest({
                    PUT: async ({ params: { id }, request }) => {
                        const data = await request.formData();
                        const title = data.get("title") as string;
                        if (title == null) throw new Response(JSON.stringify({ data: "title is empty" }), { status: 400 });
                        return await updateBanner(+id!!, { title });
                    }
                })
            },
            {
                path: ":id/image",
                action: handleRequest({
                    PUT: async ({ params: { id }, request }) => {
                        const data = await request.formData();
                        const image = data.get("image") as File;
                        if (image == null) throw new Response(JSON.stringify({ data: "image is empty" }), { status: 400 });
                        return await uploadBannerImage(+id!!, image);
                    }
                })
            },
            {
                path: "bulk",
                action: handleRequest({
                    DELETE: async ({ request }) => {
                        const { ids } = await request.json() as { ids: number[] };
                        await Promise.all(ids.map(id => deleteBanner(id)));
                        return null;
                    }
                })
            }
        ],
        Component: () => {
            const fetcher = useFetcher();
            const data = useLoaderData() as client.Paged<client.Id<BannerQueryResult>>;

            const [loading, setLoading] = useState(false);
            const [newTitle, setNewTitle] = useState("");
            const [selected, setSelected] = useState<readonly number[]>([]);
            const newValid = newTitle.length > 0;

            useEffect(() => {
                setNewTitle("");
                setLoading(false);
                setSelected([]);
            }, [data]);

            return <HeaderLayout
                start={
                    selected.length == 0
                        ? <>
                            <Searchbox disabled={loading} />
                            <PageSwitcher disabled={loading} />
                            <ClearQueryButton disabled={loading} />
                        </>
                        : <>
                            <MultipartButton icon="clear" label="Clear" onClick={() => setSelected([])} />
                            <span>{selected.length} banners selected</span>
                        </>
                }
                end={
                    selected.length == 0
                        ? <>
                            <MultipartButton
                                icon="add"
                                label="Add new banner"
                                popoverTarget="banner-popover"
                                style={{ anchorName: "--banner-anchor" }} />
                            <Popover id="banner-popover" classes={[cx("banner-popover")]} style={{ positionAnchor: "--banner-anchor" }}>
                                <Form method="POST" onSubmit={() => setLoading(true)} encType="multipart/form-data">
                                    <Input
                                        name="title"
                                        label="Banner title"
                                        supporting="This will be displayed on the banner"
                                        disabled={loading}
                                        value={newTitle}
                                        onInput={e => setNewTitle(e.currentTarget.value)} />
                                    <Input
                                        name="image"
                                        label="Banner image"
                                        type="file"
                                        disabled={loading} />
                                    <MultipartButton autoCollapse={false} type="submit" icon="check" label="Confirm" disabled={loading || !newValid} />
                                </Form>
                            </Popover>
                        </>
                        : <>
                            <MultipartButton
                                icon="delete"
                                label="Delete"
                                onClick={() => fetcher.submit({ ids: selected }, { action: "bulk", method: "DELETE", encType: "application/json" })} />
                        </>
                }>
                <Table
                    fullWidth
                    columnHeaders={<>
                        <SortableColumnHeader name="id">#</SortableColumnHeader>
                        <SortableColumnHeader name="title">Banner title</SortableColumnHeader>
                    </>}
                    columnSpec={<>
                        <col style={{ width: 80 }} />
                        <col />
                    </>}>
                    {data.content.map(banner => <Row key={banner.id}>
                        <Cell center><span>{banner.id}</span></Cell>
                        <Cell>
                            <BannerEditor
                                banner={banner}
                                disabled={loading}
                                selected={selected.includes(banner.id)}
                                setSelected={() => setSelected(toggleElement(banner.id, selected))}
                                onUpload={file => {
                                    const form = new FormData();
                                    form.set("image", file);
                                    fetcher.submit(form, { action: `${banner.id}/image`, method: "PUT", encType: "multipart/form-data" });
                                    setLoading(true);
                                }} />
                        </Cell>
                    </Row>)}
                </Table>
            </HeaderLayout>
        }
    }
];