import './Atomos.css';

export const Avatar = ({ src, alt, size = 'md' }) => {
  return (
    <img
      src={src}
      alt={alt}
      className={`atom-avatar atom-avatar--${size}`}
    />
  );
};