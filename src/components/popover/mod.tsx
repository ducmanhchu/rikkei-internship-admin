import React, { HTMLAttributes } from "react";
import styles from "./styles.module.css";
import classnames from "classnames/bind";
import classNames from "classnames";

const cx = classnames.bind(styles);

export function Popover({ id, classes = [], style = {}, mode = "auto", children }: React.PropsWithChildren<{
    id: string,
    classes?: classNames.ArgumentArray,
    style?: HTMLAttributes<HTMLDivElement>["style"]
    mode?: HTMLAttributes<HTMLDivElement>["popover"]
}>) {
    return <div className={cx("popover", ...classes)} style={style} id={id} popover={mode}>
        {children}
    </div>;
}