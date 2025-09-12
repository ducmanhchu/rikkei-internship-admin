import "./Pager.css";
import { usePager } from "../../hooks/usePager.js";
import { FancyInputBox } from "../input/FancyInputBox.js";
import { useEffect, useState } from "react";

export function Pager({ disabled = false }: { disabled?: boolean }) {
  const { page, totalPages, setPage } = usePager();

  return <>
    <button type="button" className="icon" disabled={disabled || page <= 0} onClick={() => setPage(page - 1)}>arrow_left</button>
    <button type="button" className="page-button" popoverTarget="page-popover" disabled={disabled}>Page {page + 1} of {totalPages}</button>
    <div id="page-popover" popover="auto"><PagePopoverContent current={page} count={totalPages} jump={setPage} /></div>
    <button type="button" className="icon" disabled={disabled || page >= totalPages - 1} onClick={() => setPage(page + 1)}>arrow_right</button>
  </>;
}

function PagePopoverContent({ current, count, jump }: { current: number, count: number, jump: (value: number) => unknown }) {
  const [page, setPage] = useState(current);
  useEffect(() => { setPage(current) }, [current, count]);

  return <div className="page-popover-content">
    <FancyInputBox type="number" name="Page number" value={page + 1} onInput={e => setPage(Math.max(Math.min(e.currentTarget.valueAsNumber - 1, count - 1), 0))} />
    <button type="button" className="multipart no-collapse" onClick={() => jump(page)}>
      <span className="icon">jump_to_element</span>
      <span className="label">Jump to page</span>
    </button>
  </div>
}