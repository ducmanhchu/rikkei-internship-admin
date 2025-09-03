import "./Breadcrumb.css";
import { BreadcrumbItem } from "./BreadcrumbItem";
import { dashboardRoute } from "../../routes/dashboard";
import { useNavigate } from "react-router-dom";

export function Breadcrumb() {
  const path = location.pathname.substring(1).split("/");
  const navigate = useNavigate();

  /**
   * @param {string[]} path
   * @param {import("react-router-dom").RouteObject} route 
   * @returns {import("react-router-dom").RouteObject}
   */
  function traverse(path = [], route = dashboardRoute) {
    const child = route.children.find(r => path[0] == "" ? r.index : r.path == path[0]);
    return path.length <= 1 ? child : traverse(path.slice(1), child);
  }

  return <ol className="breadcrumb">
    {path.map((e, i) => {
      const route = traverse(path.slice(0, i + 1));
      const name = route.label ?? route.id ?? route.path ?? "n/a";
      const to = "/" + path.slice(0, i + 1).join("/");
      return <BreadcrumbItem key={i} onClick={() => navigate(to)}>{name}</BreadcrumbItem>;
    })}
  </ol>;
}