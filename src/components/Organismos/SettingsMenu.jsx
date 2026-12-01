
import { Card } from '../Atomos/Card';
import { MenuItem } from '../Moleculas/MenuItem';
import './Organismos.css';

export const SettingsMenu = ({ items }) => {
  return (
    <Card>
      <div className="org-menu-list">
        {items.map((item, index) => (
          <MenuItem
            key={index}
            icon={item.icon}
            label={item.label}
            rightIcon={item.rightIcon}
            onClick={item.onClick}
          />
        ))}
      </div>
    </Card>
  );
};