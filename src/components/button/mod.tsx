import classnames from "classnames/bind";
import styles from "./styles.module.css";
import React from "react";

const cx = classnames.bind(styles);

export interface Button {
    type?: "button" | "submit" | "reset",
    style?: React.CSSProperties,
    title?: string,
    disabled?: boolean,
    popoverTarget?: string,
    onClick?: React.MouseEventHandler<HTMLButtonElement>
}

function Button({
    classes = [],
    type = "button",
    style,
    title,
    popoverTarget,
    disabled = false,
    onClick,
    children
}: React.PropsWithChildren<Button & { classes: classNames.ArgumentArray }>) {
    return <button
        className={cx("button", ...classes)}
        type={type}
        style={style}
        title={title}
        popoverTarget={popoverTarget}
        onClick={onClick}
        disabled={disabled}
        children={children} />;
}

export function TextButton(props: React.PropsWithChildren<Button>) {
    return React.createElement(Button, {
        ...props,
        classes: ["text"]
    });
}

export function IconButton(props: React.PropsWithChildren<Button>) {
    return React.createElement(Button, {
        ...props,
        classes: ["icon"]
    });
}

export function MultipartButton(props: Button & {
    autoCollapse?: boolean,
    label?: React.ReactNode,
    image?: React.ReactNode,
    icon?: string,
}) {
    const { autoCollapse = true, label, icon, image = icon != null ? <span className={cx("icon")}>{icon}</span> : null } = props;

    return React.createElement(
        Button,
        {
            ...props,
            classes: ["multipart", { collapse: autoCollapse }]
        },
        image != null ? <div className={cx("image")}>{image}</div> : null,
        label != null ? <span className={cx("label")}>{label}</span> : null
    );
}