import "./Breadcrumb.css";
import { BreadcrumbItem } from "./BreadcrumbItem";
import { dashboardRoute } from "../../routes/dashboard/index";
import { matchRoutes, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export function Breadcrumb() {
  const location = useLocation();
  const navigate = useNavigate();

  /**
   * @typedef {{ label: string, path: string }} RouteInfo
   * @type {[RouteInfo[], (value: RouteInfo[]) => void]}
   */
  const [routes, setRoutes] = useState([]);

  useEffect(() => {
    const matches = matchRoutes(dashboardRoute.children, location);
    const routes = [];

    for (const part of (matches ?? [])) {
      if (part.pathnameBase == routes.at(-1)?.path) continue;
      const path = part.pathnameBase;
      const label = typeof part.route.label == "function"
        ? part.route.label(part.params)
        : (part.route.label ?? part.route.id ?? part.route.path ?? "n/a");
      routes.push({ path, label });
    }

    setRoutes(routes);
  }, [location]);

  return <ol className="breadcrumb">
    {(routes ?? []).map((e, i) => <BreadcrumbItem key={i} onClick={() => navigate(e.path)}>{e.label}</BreadcrumbItem>)}
  </ol>;
}