import "./Breadcrumb.css";
import { BreadcrumbItem } from "./BreadcrumbItem.js";
import { routes } from "../../routes/index.js";
import { matchRoutes, RouteObject, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

export function Breadcrumb() {
  type ItemInfo = { pathname: string, name: string };

  const [t] = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const [items, setItems] = useState<ItemInfo[]>([]);

  useEffect(() => {
    const matches = matchRoutes(routes, location);
    const items: ItemInfo[] = [];

    for (const part of (matches ?? [])) {
      if ((part.route as RouteObject).index) continue;
      items.push({
        pathname: part.pathname,
        name: t(`route${part.pathname == "/" ? "" : part.pathname.replace(/\//g, ".")}.$`)
      });
    }

    setItems(items);
  }, [location]);

  return <ol className="breadcrumb">
    {items.map((e, i) => <BreadcrumbItem key={i} onClick={() => navigate(e.pathname)}>{e.name}</BreadcrumbItem>)}
  </ol>;
}