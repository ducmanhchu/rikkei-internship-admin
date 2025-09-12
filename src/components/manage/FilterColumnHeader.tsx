import "./FilterColumnHeader.css";
import React from "react";
import { SortOrder } from "../../services/types.js";
import { useSearchParams } from "react-router-dom";

export function FilterColumnHeader({ children, filter, onChangeFilter, clickable = true, disabled = false }: React.PropsWithChildren<{
  filter: SortOrder | null,
  clickable?: boolean,
  disabled?: boolean,
  onChangeFilter: (value: SortOrder) => unknown,
}>) {
  return <div className={`filter-column-header ${clickable ? "clickable" : "not-clickable"}`}>
    {
      clickable
        ? <button
          type="button"
          className={`multipart no-collapse ${filter != null ? "active" : "normal"}`}
          onClick={() => onChangeFilter(filter == SortOrder.Ascending ? SortOrder.Descending : SortOrder.Ascending)}
          disabled={disabled}>
          <span className="icon">{
            ({
              [SortOrder.Ascending]: "arrow_drop_up",
              [SortOrder.Descending]: "arrow_drop_down"
            })[filter!!] ?? "sort"
          }</span>
          <span className="label">{children}</span>
        </button>
        : <span className="label">{children}</span>
    }
  </div>;
}

export function AutoFilterColumnHeader({ children, column, defaultOrder = SortOrder.Ascending }: React.PropsWithChildren<{
  column: string,
  defaultOrder?: SortOrder,
}>) {
  const [searchParams, setSearchParams] = useSearchParams();
  const filter = searchParams.get("sortBy") == column ? (searchParams.get("sortDir") ?? defaultOrder) as SortOrder : null;

  return <FilterColumnHeader filter={filter} onChangeFilter={() => setSearchParams(p => {
    if (filter == null) {
      p.set("sortBy", column);
      p.set("sortDir", defaultOrder);
    } else {
      p.set("sortDir", filter == SortOrder.Ascending ? SortOrder.Descending : SortOrder.Ascending);
    }
    return p;
  })}>{children}</FilterColumnHeader>
}