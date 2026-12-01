import { Button } from '../Atomos/Button';
import { ProfileHeader } from '../Organismos/ProfileHeader';
import { SettingsMenu } from '../Organismos/SettingsMenu';
import { BottomNav } from '../Organismos/BottomNav';
import './Templates.css';

export const ProfileTemplate = ({
  user,
  notificationCount,
  accountItem,
  generalItems,
  activeTab,
  onChangeTab,
  onLogout,
}) => {
  return (
    <div className="tpl-container">
      <ProfileHeader
        user={user}
        notificationCount={notificationCount}
        onNotificationClick={() => alert('Notificaciones')}
      />

      <SettingsMenu items={accountItem} />

      <SettingsMenu items={generalItems} />

      <div className="tpl-logout-wrapper">
        <Button variant="danger" onClick={onLogout}>
          Logout
        </Button>
      </div>

      <BottomNav activeTab={activeTab} onChangeTab={onChangeTab} />
    </div>
  );
};