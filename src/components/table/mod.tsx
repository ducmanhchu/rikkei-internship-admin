import React from "react";
import styles from "./styles.module.css";
import classnames from "classnames/bind";

const cx = classnames.bind(styles);

export interface Table {
    readonly columnHeaders: React.ReactNode;
    readonly columnSpec?: React.ReactNode;
    readonly fullWidth?: boolean;
}

export function Table({ columnHeaders, columnSpec, fullWidth = false, children }: React.PropsWithChildren<Table>) {
    return <table className={cx("table", { "full-width": fullWidth })}>
        {columnSpec != null ? <colgroup>{columnSpec}</colgroup> : null}
        <thead><tr>{columnHeaders}</tr></thead>
        <tbody>{children}</tbody>
    </table>;
}

export function ColumnHeader({ icon, label, span, onClick }: {
    icon?: string,
    label?: React.ReactNode,
    span?: number,
    onClick?: React.MouseEventHandler<HTMLButtonElement>
}) {
    return <th colSpan={span}>
        <button type="button" className={cx("column-header")} onClick={onClick}>
            <span className={cx("icon")}>{icon}</span>
            <span className={cx("label")}>{label}</span>
        </button>
    </th>;
}

export function Row(props: React.JSX.IntrinsicElements["tr"]) {
    return React.createElement("tr", props);
}

export function Cell(props: React.JSX.IntrinsicElements["td"] & {
    center?: boolean,
    inlineEnd?: boolean
}) {
    const { center = false, inlineEnd = false } = props;

    return React.createElement("td", {
        ...Object.fromEntries(Object.entries(props).filter(([key]) => !["center", "inlineEnd"].includes(key))),
        className: cx(props.className, { center, inlineEnd }),
    });
}