import "./BreadcrumbItem.css";

export function BreadcrumbItem({ onClick, children }: React.PropsWithChildren & { onClick: () => unknown }) {
  return <li className="breadcrumb-item" onClick={onClick}>{children}</li>;
}