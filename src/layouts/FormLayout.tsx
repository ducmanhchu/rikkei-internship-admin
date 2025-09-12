import "./FormLayout.css";
import React from "react";

export function FormLayout({ children }: React.PropsWithChildren) {
  return <div className="form-layout">{children}</div>;
}

export function FormLayoutSection({ title, children }: React.PropsWithChildren<{
  title: string
}>) {
  return <div className="section">
    <header>
      <span className="title">{title}</span>
    </header>
    <div className="content">{children}</div>
  </div>;
}

export function ListLayout({ children }: React.PropsWithChildren) {
  return <div className="list-layout">{children}</div>;
}

export function FormSectionSplitLayout({ minor, major }: { minor: React.ReactNode, major: React.ReactNode }) {
  return <div className="split-layout">
    <div className="minor">{minor}</div>
    <div className="major">{major}</div>
  </div>;
}