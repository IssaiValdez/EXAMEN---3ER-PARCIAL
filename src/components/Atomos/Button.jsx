import './Atomos.css';

export const Button = ({ children, onClick, variant = 'danger', className = '' }) => {
  return (
    <button
      onClick={onClick}
      className={`atom-btn atom-btn--${variant} ${className}`}
    >
      {children}
    </button>
  );
};