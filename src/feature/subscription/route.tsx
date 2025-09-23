import { Form, RouteObject, useFetcher, useLoaderData, useNavigate } from "react-router-dom";
import { createPlan, deletePlan, getAllPlans, getStatsByMonth, getStatsByStatus } from "./rest.js";
import { HeaderLayout } from "@app/layout/header";
import { Cell, ColumnHeader, Row, Table } from "@app/component/table";
import { IconButton, MultipartButton } from "@app/component/button";
import { Popover } from "@app/component/popover";
import { Input } from "@app/component/input";
import styles from "./styles.module.css";
import classNames from "classnames/bind";
import { useEffect, useRef, useState } from "react";
import { client } from "@app/feature";
import { SubscriptionPlan } from "./types.js";
import { handleRequest } from "@app/utils/handleRequest";
import { ClearQueryButton, Searchbox, SortableColumnHeader } from "@app/component/query";
import { toggleElement } from "@app/utils/arrays";
import { queryDataFromSearchParams } from "@app/utils/query";
import { GraphContainer, GraphDataEntry, GraphLegends, PieGraph } from "@app/component/graph";
import { PeriodicLoad } from "@app/component/lazy";

const cx = classNames.bind(styles);

export const manageSubscriptionRoute: RouteObject = {
    path: "/manage/subscription-plans",
    loader: ({ request }) => getAllPlans(queryDataFromSearchParams(new URL(request.url).searchParams)),
    action: handleRequest({
        POST: async ({ request }) => {
            const data = await request.formData();
            const name = data.get("name") as string;
            const description = data.get("description") as string;
            const durationDayStr = data.get("durationDay") as string;
            const priceStr = data.get("price") as string;
            const benefits: readonly string[] = JSON.parse(data.get("benefits") as string);
            if (name == null) throw new Response(JSON.stringify({ data: "name is empty" }), { status: 400 });
            if (description == null) throw new Response(JSON.stringify({ data: "description is empty" }), { status: 400 });
            if (durationDayStr == null) throw new Response(JSON.stringify({ data: "durationDay is empty" }), { status: 400 });
            if (priceStr == null) throw new Response(JSON.stringify({ data: "price is empty" }), { status: 400 });
            return await createPlan({ planName: name, description, durationDay: +durationDayStr, price: +priceStr, benefits });
        }
    }),
    children: [
        {
            path: "bulk",
            action: handleRequest({
                DELETE: async ({ request }) => {
                    const { ids } = await request.json() as { ids: readonly number[] };
                    await Promise.all(ids.map(id => deletePlan(id)));
                    return null;
                }
            })
        }
    ],
    Component: () => {
        const fetcher = useFetcher();
        const [loading, setLoading] = useState(false);
        const [selected, setSelected] = useState<readonly number[]>([]);
        const [planName, setPlanName] = useState("");
        const [description, setDescription] = useState("");
        const [durationDay, setDurationDay] = useState(0);
        const [price, setPrice] = useState(0);
        const [benefits, setBenefits] = useState<readonly string[]>([]);
        const data = useLoaderData() as client.Id<SubscriptionPlan>[];
        const formRef = useRef<HTMLFormElement>(null);

        useEffect(() => {
            const form = formRef.current;
            if (form == null) return;

            form.onformdata = e => {
                const data = e.formData;
                data.set("benefits", JSON.stringify(benefits));
            };
        }, [formRef, benefits]);

        useEffect(() => {
            setSelected([]);
            setPlanName("");
            setDescription("");
            setDurationDay(0);
            setPrice(0);
            setBenefits([]);
        }, [data]);

        return <HeaderLayout
            start={selected.length == 0
                ? <>
                    <Searchbox />
                    <ClearQueryButton />
                </>
                : <>
                    <MultipartButton icon="clear" label="Clear" onClick={() => setSelected([])} />
                    <span>{selected.length} plans selected</span>
                </>
            }
            end={selected.length == 0
                ? <>
                    <MultipartButton icon="add" label="Add new plan" popoverTarget="plan-popover" style={{ anchorName: "--plan-button" }} />
                    <Popover id="plan-popover" classes={[cx("plan-popover")]} style={{ positionAnchor: "--plan-button" }}>
                        <Form method="POST" className={cx("content")} navigate={false} ref={formRef} onSubmit={() => setLoading(true)}>
                            <Input
                                type="text"
                                name="name"
                                label="Plan name"
                                disabled={loading}
                                value={planName}
                                onInput={e => setPlanName(e.currentTarget.value)}
                                supporting="Provide a short name for this subscription plan" />
                            <Input
                                type="text"
                                name="description"
                                label="Plan description"
                                disabled={loading}
                                value={description}
                                onInput={e => setDescription(e.currentTarget.value)}
                                supporting="A short and clear description describing this plan" />
                            <div className={cx("row")}>
                                <Input
                                    type="number"
                                    name="durationDay"
                                    label="Duration (days)"
                                    disabled={loading}
                                    min={0}
                                    step={1}
                                    value={durationDay}
                                    onInput={e => setDurationDay(e.currentTarget.valueAsNumber)} />
                                <Input
                                    type="number"
                                    name="price"
                                    label="Price"
                                    disabled={loading}
                                    min={0}
                                    step={0.01}
                                    value={price}
                                    onInput={e => setPrice(e.currentTarget.valueAsNumber)} />
                            </div>
                            <Table
                                fullWidth
                                columnHeaders={<>
                                    <ColumnHeader icon="key" label="#" />
                                    <ColumnHeader icon="menu" label="Benefits" span={3} />
                                </>}
                                columnSpec={<>
                                    <col width={80} />
                                    <col />
                                    <col width={4} />
                                    <col width={28} />
                                </>}>
                                {[...benefits, ""].map((benefit, i) => <Row key={i}>
                                    <Cell center><span>{i + 1}</span></Cell>
                                    <Cell>
                                        <Input
                                            value={benefit}
                                            onInput={e => setBenefits([...benefits.slice(0, i), e.currentTarget.value, ...benefits.slice(i + 1)])}
                                            placeholder={i == benefit.length ? "Enter new benefit..." : undefined} />
                                    </Cell>
                                    <Cell></Cell>
                                    <Cell>{i != benefits.length
                                        ? <IconButton disabled={loading} onClick={() => setBenefits([...benefits.slice(0, i), ...benefits.slice(i + 1)])}>delete</IconButton>
                                        : null
                                    }</Cell>
                                </Row>)}
                            </Table>
                            <MultipartButton type="submit" icon="check" label="Confirm" />
                        </Form>
                    </Popover>
                </>
                : <>
                    <MultipartButton icon="delete" label="Delete" onClick={() => {
                        fetcher.submit({ ids: selected }, { encType: "application/json", action: "bulk", method: "DELETE" });
                        setLoading(true);
                    }} />
                </>
            }>
            <Table
                fullWidth
                columnHeaders={<>
                    <SortableColumnHeader name="id" span={2}>#</SortableColumnHeader>
                    <SortableColumnHeader name="planName">Plan name</SortableColumnHeader>
                    <SortableColumnHeader name="durationDay">Duration (days)</SortableColumnHeader>
                </>}
                columnSpec={<>
                    <col width={80} />
                    <col width={28} />
                    <col />
                    <col width={180} />
                </>}>
                {data.map(plan => <Row key={plan.id}>
                    <Cell center><span>{plan.id}</span></Cell>
                    <Cell>
                        <Input
                            type="checkbox"
                            checked={selected.includes(plan.id)}
                            onChange={() => setSelected(toggleElement(plan.id, selected))} />
                    </Cell>
                    <Cell>
                        <div className={cx("plan-cell")}>
                            <span className={cx("name")}>{plan.planName}</span>
                            <span className={cx("description")}>{plan.description}</span>
                        </div>
                    </Cell>
                    <Cell inlineEnd><span>{plan.durationDay}</span></Cell>
                </Row>)}
            </Table>
        </HeaderLayout>;
    }
};

export const subscriptionStatRoute: RouteObject = {
    path: "/stats/subscriptions",
    Component: () => {
        const navigate = useNavigate();

        return <PeriodicLoad
            factory={() => Promise.all([getStatsByStatus(), getStatsByMonth()])}
            loaded={([status, month]) => {
                const statusGraph = status.map(({ name, value }) => ({ label: name, value }) satisfies GraphDataEntry);

                return <HeaderLayout
                    start={<>
                        <MultipartButton icon="arrow_back" label="Back" onClick={() => navigate(-1)} />
                        <span>Subscription stats</span>
                    </>}>
                    <div style={{
                        padding: "8px",
                        display: "grid",
                        gridTemplateColumns: "repeat(auto-fill, minmax(400px, 1fr))",
                        gridAutoRows: "400px",
                        gap: "8px"
                    }}>
                        <GraphContainer
                            title="Portion by status"
                            graph={<PieGraph data={statusGraph} />}
                            legends={<GraphLegends series={statusGraph} />} />
                        {/* TODO: Bar graph */}
                        <GraphContainer
                            title="Subscriptions by month"
                            graph={<></>} />
                    </div>
                </HeaderLayout>;
            }}
        />;
    }
};