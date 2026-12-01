import './Atomos.css';

export const Badge = ({ count }) => {
  if (!count || count <= 0) return null;

  return <span className="atom-badge">{count}</span>;
};