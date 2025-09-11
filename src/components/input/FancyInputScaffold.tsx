import "./FancyInput.css";
import React from "react";

export function FancyInputScaffold({ className = "", name, support, children }: React.PropsWithChildren<{
  className?: string,
  name?: string,
  support?: string,
}>) {
  return <div className={`fancy-input ${className}`}>
    {name != null ? <div className="label">{name}</div> : null}
    {children}
    {support != null ? <div className="supporting-text">{support}</div> : null}
  </div>;
}