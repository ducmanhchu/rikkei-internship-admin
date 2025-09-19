import classNames from "classnames/bind";
import React, { InputHTMLAttributes } from "react";
import styles from "./styles.module.css";

const cx = classNames.bind(styles);

export function InputBase({ label, supporting, children }: React.PropsWithChildren<{
    label?: React.ReactNode;
    supporting?: React.ReactNode;
}>) {
    return <div className={cx("input")}>
        {label != null ? <div className={cx("label")}>{label}</div> : null}
        {children}
        {supporting != null ? <div className={cx("supporting")}>{supporting}</div> : null}
    </div>
}

export function Input({ type = "text", name, label, supporting, disabled, value, min, max, step, checked, placeholder, onInput, onChange }: {
    type?: (InputHTMLAttributes<HTMLInputElement>)["type"],
    name?: string,
    label?: React.ReactNode,
    supporting?: React.ReactNode,
    disabled?: boolean,
    value?: string | number | readonly string[],
    min?: number,
    max?: number,
    step?: number,
    checked?: boolean,
    placeholder?: string,
    onInput?: React.FormEventHandler<HTMLInputElement>,
    onChange?: React.ChangeEventHandler<HTMLInputElement>
}) {
    return <InputBase label={label} supporting={supporting}>
        <input
            className={cx("generic")}
            type={type}
            name={name}
            disabled={disabled}
            value={value}
            min={min}
            max={max}
            step={step}
            checked={checked}
            placeholder={placeholder}
            onInput={onInput}
            onChange={onChange} />
    </InputBase>;
}