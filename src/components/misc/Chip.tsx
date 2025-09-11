import "./Chip.css";
import React, { MouseEvent } from "react";

export function Chip({ children, className = "", popoverTarget, onClick }: React.PropsWithChildren<{
  className?: string,
  popoverTarget?: string,
  onClick?: (e: MouseEvent<HTMLButtonElement>) => unknown
}>) {
  return onClick != null || popoverTarget != null
    ? <button type="button" className={`chip ${className}`} popoverTarget={popoverTarget} onClick={onClick}>{children}</button>
    : <div className={`chip ${className}`} onClick={onClick}>{children}</div>;
}