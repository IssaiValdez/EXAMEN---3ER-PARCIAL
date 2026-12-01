import './Atomos.css';

export const Card = ({ children, className = '' }) => {
  return <div className={`atom-card ${className}`}>{children}</div>;
};