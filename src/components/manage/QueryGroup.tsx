import "./QueryGroup.css";
import { useEffect, useState } from "react";
import { SortOrder } from "../../services/types.js";
import { FancyInputBox } from "../input/FancyInputBox.js";

export function QueryGroup({
  keyword,
  sort: [sortColumn, sortOrder],
  fields,
  page,
  pageCount,
  disabled,
  onQueryChange
}: {
  keyword: string,
  sort: [string, SortOrder],
  fields: { column: string, name: string }[],
  page: number,
  pageCount: number,
  disabled: boolean,
  onQueryChange: (keyword: string, sort: [string, SortOrder], page: number) => unknown
}) {
  const [currentKeyword, setCurrentKeyword] = useState(keyword);
  const [specificPage, setSpecificPage] = useState(page);

  useEffect(() => { setSpecificPage(page) }, [page]);

  return <>
    <input type="search" name="Search" placeholder="Search..." disabled={disabled} value={currentKeyword} onInput={e => setCurrentKeyword(e.currentTarget.value)} />
    <button type="button" className="icon" disabled={disabled} onClick={() => onQueryChange(currentKeyword, [sortColumn, sortOrder], page)}>search</button>
    <button type="button" className="multipart sort-button" popoverTarget="sort-popover">
      <span className="icon">sort</span>
      <span className="label">Sort</span>
    </button>
    <div id="sort-popover" popover="auto" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <div style={{ display: "flex", flexDirection: "row", gap: 8 }}>
        {fields.map(({ column, name }) => <button
          key={column}
          type="button"
          disabled={disabled}
          className={`multipart no-collapse ${sortColumn == column ? "scheme-inverted" : "scheme-normal"}`}
          onClick={() => onQueryChange(keyword, [column, sortOrder], page)}>
          <span className="icon">sort</span>
          <span className="label">{name}</span>
        </button>)}
      </div>
      <div style={{ display: "flex", flexDirection: "row", gap: 8 }}>
        {[
          [SortOrder.Ascending, "Ascending"],
          [SortOrder.Descending, "Descending"]
        ].map(([order, name], i) => <button
          key={i}
          type="button"
          className={`multipart no-collapse ${sortOrder == order ? "scheme-inverted" : "scheme-normal"}`}
          disabled={disabled}
          onClick={() => onQueryChange(keyword, [sortColumn, order as SortOrder], page)}>
          <span className="icon">sort</span>
          <span className="label">{name}</span>
        </button>)}
      </div>
    </div>
    <button type="button" className="icon" disabled={disabled || page <= 0} onClick={() => onQueryChange(keyword, [sortColumn, sortOrder], page - 1)}>arrow_left</button>
    <button type="button" className="page-button" popoverTarget="page-popover">Page {page + 1} of {pageCount}</button>
    <div id="page-popover" popover="auto" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <FancyInputBox
        type="number"
        name="Jump to page"
        value={specificPage + 1}
        onInput={e => {
          const value = e.currentTarget.valueAsNumber;
          if (Number.isNaN(value)) return;
          setSpecificPage(Math.max(Math.min(value - 1, pageCount - 1), 0));
        }} />
      <button type="button" className="multipart" disabled={disabled} onClick={() => onQueryChange(keyword, [sortColumn, sortOrder], specificPage)}>
        <span className="icon">check</span>
        <span className="label">Accept</span>
      </button>
    </div>
    <button type="button" className="icon" disabled={disabled || page >= pageCount - 1} onClick={() => onQueryChange(keyword, [sortColumn, sortOrder], page + 1)}>arrow_right</button>
  </>;
}