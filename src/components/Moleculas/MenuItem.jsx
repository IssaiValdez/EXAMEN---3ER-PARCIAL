import { Icon } from '../Atomos/Icon';
import { Typography } from '../Atomos/Typography';
import './Moleculas.css';

export const MenuItem = ({ icon, label, rightIcon = 'chevron', onClick }) => {
  return (
    <button className="mol-menu-item" onClick={onClick}>
      <div className="mol-menu-left">
        <Icon name={icon} size={20} color="#4b5563" />
        <Typography variant="label">{label}</Typography>
      </div>
      <Icon name={rightIcon} size={18} color="#9ca3af" />
    </button>
  );
};