import { useState } from "react";
import { SortBy } from "../../services/service.js";

export function QueryGroup({ keyword, sort, disabled, onQueryChange }: {
    keyword: string,
    sort: SortBy,
    disabled: boolean,
    onQueryChange: (keyword: string, sort: SortBy) => unknown
}) {
    const [currentKeyword, setCurrentKeyword] = useState(keyword);

    return <>
        <input type="search" name="Search" placeholder="Search banners..." disabled={disabled} value={currentKeyword} onInput={e => setCurrentKeyword(e.currentTarget.value)} />
        <button type="button" className="icon" disabled={disabled} onClick={() => onQueryChange(currentKeyword, sort)}>search</button>
        <button type="button" className={`multipart ${sort != SortBy.None ? "scheme-inverted" : "scheme-normal"}`} popoverTarget="sort-popover">
            <span className="icon">sort</span>
            <span className="label">Sort</span>
        </button>
        <div id="sort-popover" popover="auto" style={{ left: "anchor(left)", top: "anchor(bottom)", display: "flex", flexDirection: "column", gap: 4 }}>
            {[
                [SortBy.None, "block", "No sorting"],
                [SortBy.Name, "sort", "Sort by name"],
            ].map(([type, icon, label], i) => (
                <button
                    key={i}
                    type="button"
                    className={`multipart no-collapse ${sort == type ? "scheme-inverted" : "scheme-normal"}`}
                    onClick={() => onQueryChange(keyword, type as SortBy)}
                    disabled={disabled}>
                    <span className="icon">{icon}</span>
                    <span className="label">{label}</span>
                </button>
            ))}
        </div>
    </>;
}