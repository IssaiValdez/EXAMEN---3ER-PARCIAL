import { Button } from '../Atomos/Button';
import { Icon } from '../Atomos/Icon';
import { Badge } from '../Atomos/Badge';

export const NotificationButton = ({ count, onClick }) => {
  return (
    <Button variant="icon" onClick={onClick}>
      <Icon name="bell" size={20} color="#374151" />
      <Badge count={count} />
    </Button>
  );
};