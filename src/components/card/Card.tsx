import "./Card.css";

export function Card({ image, onClick, children, disabled }: React.PropsWithChildren<{
  image?: React.ReactNode,
  onClick?: () => unknown,
  disabled?: boolean
}>) {
  return <button className="card" onClick={onClick} disabled={disabled}>
    {image ? <div className="image">{image}</div> : null}
    <div className="content">{children}</div>
  </button>;
}