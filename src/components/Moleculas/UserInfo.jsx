import { Avatar } from '../Atomos/Avatar';
import { Typography } from '../Atomos/Typography';
import './Moleculas.css';

export const UserInfo = ({ avatarSrc, name, email }) => {
  return (
    <div className="mol-user-info">
      <Avatar src={avatarSrc} alt={name} size="md" />
      <div className="mol-user-text">
        <Typography variant="title">{name}</Typography>
        <Typography variant="subtitle">{email}</Typography>
      </div>
    </div>
  );
};