import { Card } from '../Atomos/Card';
import { UserInfo } from '../Moleculas/UserInfo';
import { NotificationButton } from '../Moleculas/NotificationButton';
import './Organismos.css';

export const ProfileHeader = ({ user, notificationCount, onNotificationClick }) => {
  return (
    <Card>
      <div className="org-header-content">
        <UserInfo
          avatarSrc={user.avatar}
          name={user.name}
          email={user.email}
        />
        <NotificationButton
          count={notificationCount}
          onClick={onNotificationClick}
        />
      </div>
    </Card>
  );
};