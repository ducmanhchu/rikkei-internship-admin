import "./FilterColumnHeader.css";
import React from "react";
import { SortOrder } from "../../services/types.js";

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