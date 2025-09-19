import classNames from "classnames/bind";
import styles from "./styles.module.css";
import { Input } from "@app/component/input";
import { BannerQueryResult } from "./types.js";
import { useEffect, useState } from "react";
import { MultipartButton } from "@app/component/button";
import { Form } from "react-router-dom";
import { client } from "@app/feature";

const cx = classNames.bind(styles);

export function BannerEditor({ banner, disabled, selected, setSelected, onUpload }: {
    banner: client.Id<BannerQueryResult>,
    disabled?: boolean
    selected?: boolean,
    setSelected?: (selected: boolean) => unknown,
    onUpload?: (file: File) => unknown
}) {
    const [title, setTitle] = useState(banner.title);
    const changed = title != banner.title;
    const valid = title.length > 0;

    function revert() {
        setTitle(banner.title);
    }

    useEffect(() => { revert() }, [banner.title]);

    return <Form className={cx("banner-editor")} action={`${banner.id}`} method="PUT" navigate={false}>
        {banner.imageUrl != null ? <img className={cx("banner-image")} src={banner.imageUrl} alt={banner.title} /> : null}
        <div className={cx("scrim")}></div>
        <div className={cx("left")}>
            <Input
                type="checkbox"
                disabled={disabled}
                checked={selected}
                onChange={setSelected ? e => setSelected(e.currentTarget.checked) : undefined} />
            <MultipartButton icon="upload" label="Upload image" disabled={disabled} onClick={() => {
                const e = document.createElement("input");
                e.type = "file";
                e.accept = "image/*";
                e.click();
                e.onchange = () => {
                    const [file] = e.files as unknown as File[];
                    if (file != null && onUpload) onUpload(file);
                };
            }} />
        </div>
        <div className={cx("right")}>{
            changed
                ? <>
                    <MultipartButton
                        icon="undo"
                        label="Revert"
                        onClick={revert} />
                    <MultipartButton
                        type="submit"
                        icon="save"
                        label="Save"
                        disabled={disabled || !valid} />
                </>
                : null
        }</div>
        <div className={cx("bottom")}>
            <Input
                label="Banner title"
                name="title"
                value={title}
                onInput={e => setTitle(e.currentTarget.value)}
                disabled={disabled} />
        </div>
    </Form>;
}