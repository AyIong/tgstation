import type { Dispatch, SetStateAction } from 'react';
import { useBackend } from 'tgui/backend';
import { Button, Stack } from 'tgui-modern/components';

import type { AirAlarmData, AlarmScreen } from '../types';

type Props = {
  setScreen?: Dispatch<SetStateAction<AlarmScreen>>;
};

export function AirAlarmControlHome(props: Props) {
  const { act, data } = useBackend<AirAlarmData>();
  const { setScreen } = props;
  if (!setScreen) {
    throw new Error('setScreen is required');
  }

  const {
    allowLinkChange,
    atmosAlarm,
    filteringPath,
    panicSiphonPath,
    selectedModePath,
    sensor,
  } = data;

  const isPanicSiphoning = selectedModePath === panicSiphonPath;
  return (
    <Stack vertical>
      <Stack.Item>
        <Button
          startIcon={atmosAlarm ? 'exclamation-triangle' : 'exclamation'}
          color={atmosAlarm && 'caution'}
          onClick={() => act(atmosAlarm ? 'reset' : 'alarm')}
        >
          Area Atmosphere Alarm
        </Button>
      </Stack.Item>
      <Stack.Item mb={1}>
        <Button
          startIcon={isPanicSiphoning ? 'exclamation-triangle' : 'exclamation'}
          color={isPanicSiphoning && 'danger'}
          onClick={() =>
            act('mode', {
              mode: isPanicSiphoning ? filteringPath : panicSiphonPath,
            })
          }
        >
          Panic Siphon
        </Button>
      </Stack.Item>
      <Stack.Item>
        <Button startIcon="sign-out-alt" onClick={() => setScreen('vents')}>
          Vent Controls
        </Button>
      </Stack.Item>
      <Stack.Item>
        <Button startIcon="filter" onClick={() => setScreen('scrubbers')}>
          Scrubber Controls
        </Button>
      </Stack.Item>
      <Stack.Item>
        <Button startIcon="cog" onClick={() => setScreen('modes')}>
          Operating Mode
        </Button>
      </Stack.Item>
      <Stack.Item>
        <Button startIcon="chart-bar" onClick={() => setScreen('thresholds')}>
          Alarm Thresholds
        </Button>
      </Stack.Item>
      {!!sensor && !!allowLinkChange && (
        <Stack.Item>
          <Button.Confirm
            startIcon="link-slash"
            color="danger"
            onClick={() => act('disconnect_sensor')}
          >
            Disconnect Sensor
          </Button.Confirm>
        </Stack.Item>
      )}
    </Stack>
  );
}
