import { Button, NoticeBox, Stack } from 'tgui-modern/components';

import { useBackend } from '../../backend';

/**
 * This component by expects the following fields to be returned
 * from ui_data:
 *
 * - siliconUser: boolean
 * - locked: boolean
 *
 * And expects the following ui_act action to be implemented:
 *
 * - lock - for toggling the lock as a silicon user.
 *
 * All props can be redefined if you want custom behavior, but
 * it's preferred to stick to defaults.
 */
export const InterfaceLockNoticeBox = (props) => {
  const { act, data } = useBackend();
  const {
    siliconUser = data.siliconUser,
    locked = data.locked,
    onLockStatusChange = () => act('lock'),
    accessText = 'ID-картой',
    preventLocking = data.preventLocking,
  } = props;
  // For silicon users
  if (siliconUser) {
    return (
      <NoticeBox color="grey">
        <Stack align="center">
          <Stack.Item>Состояние блокировки интерфейса:</Stack.Item>
          <Stack.Item grow={1} />
          <Stack.Item>
            <Button
              m={0}
              color={locked ? 'red' : 'green'}
              startIcon={locked ? 'lock' : 'unlock'}
              disabled={preventLocking}
              onClick={() => {
                if (onLockStatusChange) {
                  onLockStatusChange(!locked);
                }
              }}
            >
              {locked ? 'Заблокирован' : 'Разблокирован'}
            </Button>
          </Stack.Item>
        </Stack>
      </NoticeBox>
    );
  }
  // For everyone else
  return (
    <NoticeBox>
      Проведите {accessText}, чтобы{' '}
      {locked ? 'разблокировать' : 'заблокировать'} интерфейс.
    </NoticeBox>
  );
};
