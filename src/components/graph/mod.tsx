import React, { useMemo } from "react";
import styles from "./styles.module.css";
import classNames from "classnames/bind";

const cx = classNames.bind(styles);
const fmt = new Intl.NumberFormat(undefined, { notation: "compact" });

export function GraphContainer({ title, legends, graph, className, onClick }: {
    title?: React.ReactNode,
    legends?: React.ReactNode,
    graph: React.ReactNode,
    className?: string,
    onClick?: () => unknown
}) {
    return <div className={cx("graph-container", className, { clickable: onClick != null })} onClick={onClick}>
        {title != null ? <div className={cx("title")}>{title}</div> : null}
        <div className={cx("content")}>
            <div className={cx("graph")}>{graph}</div>
            {legends != null ? <div className={cx("legends")}>{legends}</div> : null}
        </div>
    </div>;
}

export interface GraphSeries {
    readonly label: string;
    readonly color?: string;
}

export interface GraphDataEntry extends GraphSeries {
    readonly value: number;
}

export function GraphLegends({ series }: { series: GraphSeries[] }) {
    return <div className={cx("graph-legends")}>
        {series.map((s, i) => <div key={i} className={cx("entry")} style={{ "--element-color": s.color ?? generateSeriesColor(i) }}>{s.label}</div>)}
    </div>;
}

export function generateSeriesColor(index: number) {
    return `oklch(from var(--scheme-control-background) calc(l - ${index * 0.06}) calc(c + ${index * 0.02}) calc(h + ${index * 4}))`;
}

export function PieGraph({ data, total }: { data: GraphDataEntry[], total?: number }) {
    const sum = useMemo(() => total ?? data.map(v => v.value).reduce((a, b) => a + b, 0), [data, total]);
    let accum = 0;

    if (data.length == 0) return <div>No data</div>;
    return <svg viewBox="0 0 100 100">
        {
            data.map(({ label, value, color }, i) => {
                if (value <= 0) return <React.Fragment key={i}></React.Fragment>;
                const from = accum;
                const to = from + value;
                const fromAngle = Math.PI * 2 * from / sum;
                const toAngle = Math.PI * 2 * to / sum;
                const textPos = [
                    50 + Math.cos((fromAngle + toAngle) / 2) * 30,
                    50 - Math.sin((fromAngle + toAngle) / 2) * 30
                ];
                accum += value;

                return <g key={i}>
                    {
                        Math.abs(toAngle - fromAngle) >= Math.PI * 2
                            ? <circle
                                id={`path-${i}`}
                                cx={50}
                                cy={50}
                                r={50}
                                className={cx("chart-element")}
                                style={{ "--element-color": color ?? generateSeriesColor(i) }} />
                            : <path
                                id={`path-${i}`}
                                d={`
                                    M 50,50
                                    L ${50 + Math.cos(fromAngle) * 50},${50 - Math.sin(fromAngle) * 50}
                                    A 50,50 0 ${(Math.abs(toAngle - fromAngle) > Math.PI ? 1 : 0)} 0 ${50 + Math.cos(toAngle) * 50},${50 - Math.sin(toAngle) * 50}
                                    Z
                                `}
                                className={cx("chart-element")}
                                style={{ "--element-color": color ?? generateSeriesColor(i) }} />
                    }
                    {
                        Math.abs(toAngle - fromAngle) >= Math.PI / 180 * 15
                            ? <>
                                <text
                                    x={textPos[0]}
                                    y={textPos[1] - 2}
                                    fontSize={4}
                                    alignmentBaseline="middle"
                                    textAnchor="middle"
                                >{label} ({fmt.format(value)})</text>
                                <text
                                    x={textPos[0]}
                                    y={textPos[1] + 2}
                                    fontSize={4}
                                    alignmentBaseline="middle"
                                    textAnchor="middle"
                                >{Math.round(value / sum * 100)}%</text>
                            </>
                            : null
                    }
                </g>;
            })
        }
    </svg>;
}