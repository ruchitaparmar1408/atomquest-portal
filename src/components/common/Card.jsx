export default function Card({ title, value, children, className = '' }) {
  return (
    <div className={`card ${className}`.trim()}>
      {title && <p className="card__title">{title}</p>}
      {value !== undefined && <p className="card__value">{value}</p>}
      {children}
    </div>
  );
}
