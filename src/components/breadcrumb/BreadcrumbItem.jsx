import "./BreadcrumbItem.css";

/**
 * @param {{
 *   onClick?: () => unknown,
 *   children: string
 * }} param0 
 * @returns 
 */
export function BreadcrumbItem({ onClick, children }) {
  return <li className="breadcrumb-item" onClick={onClick}>{children}</li>;
}