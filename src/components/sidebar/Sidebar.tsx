import "./Sidebar.css";
import React from "react";

export function Sidebar({ expanded = true, level = 0, children }: React.PropsWithChildren<{
  expanded?: boolean
  level?: number
}>) {
  return <div className={`sidebar ${expanded ? "expanded" : "collapsed"} level-${level}`}>
    {children}
  </div>;
}
