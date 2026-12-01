import { Icon } from '../Atomos/Icon';
import './Organismos.css';

export const BottomNav = ({ activeTab, onChangeTab }) => {
  const tabs = [
    { id: 'home', icon: 'home' },
    { id: 'notes', icon: 'notes' },
    { id: 'user', icon: 'user' },
  ];

  return (
    <nav className="org-bottom-nav">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            className="org-nav-btn"
            onClick={() => onChangeTab(tab.id)}
          >
            <Icon
              name={tab.icon}
              size={24}
              color={isActive ? '#22c55e' : '#6b7280'}
              fill={isActive && tab.id === 'user' ? '#22c55e' : 'none'}
            />
          </button>
        );
      })}
    </nav>
  );
};