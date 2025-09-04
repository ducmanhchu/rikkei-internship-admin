import "./ManageLayout.css";

/**
 * A layout for most manage pages.
 * 
 * Slots:
 * 
 * - **Trailing**: Trailing contents;
 * - **Actions**: Contains the common buttons that can be used to perform actions on all entries.
 * 
 * @param {{ leading: JSX.Element, actions: JSX.Element, children: JSX.Element }} param0
 */
export function ManageLayout({
  leading,
  actions,
  children
}) {
  return <div className="manage-layout">
    <header>
      <div className="leading">{leading}</div>
      <div className="spacer"></div>
      <div className="actions">{actions}</div>
    </header>
    <div className="content">{children}</div>
  </div>;
}