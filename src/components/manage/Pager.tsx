import { usePager } from "../../hooks/usePager.js";

export function Pager({ disabled = false }: { disabled?: boolean }) {
  const { page, totalPages, setPage } = usePager();

  return <>
    <button type="button" className="icon" disabled={disabled || page <= 0} onClick={() => setPage(page - 1)}>arrow_left</button>
    <button type="button" disabled={disabled}>Page {page + 1} of {totalPages}</button>
    <button type="button" className="icon" disabled={disabled || page >= totalPages - 1} onClick={() => setPage(page + 1)}>arrow_right</button>
  </>;
}