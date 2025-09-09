import "./Note.css";
import React from "react";

export function Note({ children }: React.PropsWithChildren) {
  return <div className="note">{children}</div>;
}