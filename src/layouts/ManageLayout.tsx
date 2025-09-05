import React from "react";
import "./ManageLayout.css";

export function ManageLayout({ leading, actions, children }: React.PropsWithChildren & {
  leading: React.ReactNode,
  actions: React.ReactNode
}) {
  return <div className="manage-layout">
    <header>
      <div className="leading">{leading}</div>
      <div className="spacer"></div>
      <div className="actions">{actions}</div>
    </header>
    <div className="content">{children}</div>
  </div>;
}