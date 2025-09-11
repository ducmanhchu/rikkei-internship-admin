import "./ChipGroup.css"
import React from "react";

export function ChipGroup({ children }: React.PropsWithChildren) {
  return <div className="chip-group">{children}</div>;
}