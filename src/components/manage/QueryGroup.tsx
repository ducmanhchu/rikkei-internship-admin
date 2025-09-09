import "./QueryGroup.css";
import { useEffect, useState } from "react";
import { FancyInputBox } from "../input/FancyInputBox.js";

export function QueryGroup({ keyword, page, pageCount, disabled, setQuery }: {
  keyword: string,
  page: number,
  pageCount: number,
  disabled: boolean,
  setQuery: (options: Partial<{ keyword: string, page: number }>) => unknown
}) {
  const [currentKeyword, setCurrentKeyword] = useState(keyword);
  const [specificPage, setSpecificPage] = useState(page);

  useEffect(() => { setSpecificPage(page) }, [page]);

  return <>
    <input type="search" name="Search" placeholder="Search..." disabled={disabled} value={currentKeyword} onInput={e => setCurrentKeyword(e.currentTarget.value)} />
    <button type="button" className="icon" disabled={disabled} onClick={() => setQuery({ keyword: currentKeyword })}>search</button>
    <button type="button" className="icon" disabled={disabled || page <= 0} onClick={() => setQuery({ page: page - 1 })}>arrow_left</button>
    <button type="button" className="page-button" popoverTarget="page-popover">Page {page + 1} of {pageCount}</button>
    <div id="page-popover" popover="auto">
      <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        <FancyInputBox
          type="number"
          name="Page number"
          value={specificPage + 1}
          onInput={e => {
            const value = e.currentTarget.valueAsNumber;
            if (Number.isNaN(value)) return;
            setSpecificPage(Math.max(Math.min(value - 1, pageCount - 1), 0));
          }} />
        <button type="button" className="multipart" disabled={disabled} onClick={() => setQuery({ page: specificPage })}>
          <span className="icon">jump_to_element</span>
          <span className="label">Jump to page</span>
        </button>
      </div>
    </div>
    <button type="button" className="icon" disabled={disabled || page >= pageCount - 1} onClick={() => setQuery({ page: page + 1 })}>arrow_right</button>
  </>;
}