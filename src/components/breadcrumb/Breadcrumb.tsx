import "./Breadcrumb.css";
import { BreadcrumbItem } from "./BreadcrumbItem.js";
import { routes } from "../../routes/index.js";
import { matchRoutes, useLocation, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export function Breadcrumb() {
  type ItemInfo = { pathname: string, name: string };

  const location = useLocation();
  const navigate = useNavigate();
  const [items, setItems] = useState<ItemInfo[]>([]);

  useEffect(() => {
    const matches = matchRoutes(routes, location);
    const items: ItemInfo[] = [];

    for (const part of (matches ?? [])) {
      if (part.route.index) continue;
      // TODO: Fetch route's display name
      items.push({ pathname: part.pathname, name: part.pathname });
    }

    setItems(items);
  }, [location]);

  return <ol className="breadcrumb">
    {items.map((e, i) => <BreadcrumbItem key={i} onClick={() => navigate(e.pathname)}>{e.name}</BreadcrumbItem>)}
  </ol>;
}