import React from "react";
import "./CardTag.css";

export function CardTag({ children }: React.PropsWithChildren) {
    return <div className="card-tag">{children}</div>;
}