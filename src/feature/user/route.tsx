import { HeaderLayout } from "@app/layout/header";
import { RouteObject, useFetcher, useLoaderData } from "react-router-dom";
import { changeUserStatus, getAllUsers } from "./rest.js";
import { queryDataFromSearchParams } from "@app/utils/query";
import { client } from "@app/feature";
import { UserQueryResult } from "./types.js";
import { Cell, Row, Table } from "@app/component/table";
import { ClearQueryButton, PageSwitcher, Searchbox, SortableColumnHeader } from "@app/component/query";
import styles from "./styles.module.css";
import classNames from "classnames/bind";
import { useEffect, useState } from "react";
import { toggleElement } from "@app/utils/arrays";
import { MultipartButton } from "@app/component/button";
import { handleRequest } from "@app/utils/handleRequest";

const cx = classNames.bind(styles);

export const routes: RouteObject[] = [
    {
        path: "/manage/users",
        loader: ({ request }) => getAllUsers(queryDataFromSearchParams(new URL(request.url).searchParams)),
        children: [
            {
                path: "bulk/status",
                action: handleRequest({
                    PUT: async ({ request }) => {
                        const { ids, status } = await request.json() as { ids: readonly number[], status: UserQueryResult["status"] };
                        await Promise.all(ids.map(id => changeUserStatus(id, status)));
                        return null;
                    }
                })
            }
        ],
        Component: () => {
            const fetcher = useFetcher();
            const data = useLoaderData() as client.Paged<client.Id<UserQueryResult>>;

            const [loading, setLoading] = useState(false);
            const [selected, setSelected] = useState<readonly number[]>([]);

            useEffect(() => {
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
                        <MultipartButton icon="clear" label="Clear" onClick={() => setSelected([])} />
                        <span>{selected.length} users selected</span>
                    </>
                }
                end={selected.length == 0
                    ? <></>
                    : <>
                        <MultipartButton
                            icon="thumb_up"
                            label="Unblock all"
                            disabled={loading}
                            onClick={() => {
                                fetcher.submit({ ids: selected, status: "ACTIVE" }, { action: "bulk/status", method: "PUT", encType: "application/json" });
                                setLoading(true);
                            }} />
                        <MultipartButton
                            icon="block"
                            label="Block all"
                            disabled={loading}
                            onClick={() => {
                                fetcher.submit({ ids: selected, status: "BLOCKED" }, { action: "bulk/status", method: "PUT", encType: "application/json" });
                                setLoading(true);
                            }} />
                    </>
                }>
                <Table
                    fullWidth
                    columnHeaders={<>
                        <SortableColumnHeader name="id" span={2}>#</SortableColumnHeader>
                        <SortableColumnHeader name="firstName">First name</SortableColumnHeader>
                        <SortableColumnHeader name="lastName">Last name</SortableColumnHeader>
                        <SortableColumnHeader name="status">Status</SortableColumnHeader>
                    </>}
                    columnSpec={<>
                        <col width={80} />
                        <col width={32} />
                        <col />
                        <col />
                        <col width={180} />
                    </>}>
                    {data.content.map(user => <Row key={user.id}>
                        <Cell center><span>{user.id}</span></Cell>
                        <Cell>
                            <div className={cx("profile-image")}>
                                <img src={user.profileImage ?? undefined} />
                                <input type="checkbox" checked={selected.includes(user.id)} onChange={() => setSelected(toggleElement(user.id, selected))} />
                            </div>
                        </Cell>
                        <Cell><span>{user.firstName}</span></Cell>
                        <Cell><span>{user.lastName}</span></Cell>
                        <Cell><span>{user.status}</span></Cell>
                    </Row>)}
                </Table>
            </HeaderLayout>
        }
    }
];