import "./Card.css";

export function Card({ image, imageUrl, onClick, children, disabled }: React.PropsWithChildren<{
  image?: React.ReactNode,
  imageUrl?: string,
  onClick?: () => unknown,
  disabled?: boolean
}>) {
  return <button className="card" onClick={onClick} disabled={disabled}>
    {(image || imageUrl)
      ? <div
        className="image"
        style={{ backgroundImage: imageUrl != null ? `url(${imageUrl})` : undefined }}>{image}</div>
      : null}
    <div className="content">{children}</div>
  </button>;
}