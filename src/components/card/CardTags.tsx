import React from "react";
import "./CardTags.css";

export function CardTags({ children }: React.PropsWithChildren) {
    return <div className="card-tags">{children}</div>;
}