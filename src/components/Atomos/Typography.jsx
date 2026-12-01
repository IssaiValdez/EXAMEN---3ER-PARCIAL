import './Atomos.css';

export const Typography = ({ children, variant = 'label', className = '' }) => {
  return (
    <span className={`atom-text--${variant} ${className}`}>
      {children}
    </span>
  );
};