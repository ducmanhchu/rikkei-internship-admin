import "./Card.css";

/**
 * @param {{
 *   image?: JSX.Element | JSX.Element[],
 *   onClick?: (e: MouseEvent) => unknown,
 *   children: JSX.Element | JSX.Element[],
 *   disabled?: boolean
 * }} param0 
 * @returns 
 */
export function Card({ image, onClick, children, disabled }) {
  return <button className="card" onClick={onClick} disabled={disabled}>
    {image ? <div className="image">{image}</div> : null}
    <div className="content">{children}</div>
  </button>;
}