import {
  Box,
  Button,
  LabeledList,
  Modal,
  NumberInput,
  ProgressBar,
  Section,
  Stack,
} from 'tgui-modern/components';
import { formatPower } from 'tgui-modern/format';
import type { BooleanLike } from 'tgui-modern/react';

import { useBackend } from '../backend';
import { Window } from '../layouts';

type TurbineInfo = {
  connected: BooleanLike;
  active: BooleanLike;
  rpm: number;
  power: number;
  temp: number;
  integrity: number;
  max_rpm: number;
  max_temperature: number;
  regulator: number;
};

const TurbineDisplay = (props) => {
  const { act, data } = useBackend<TurbineInfo>();

  return (
    <Section
      title="Status"
      buttons={
        <Button
          startIcon={data.active ? 'power-off' : 'times'}
          selected={data.active}
          disabled={!!(data.rpm >= 1000)}
          onClick={() => act('toggle_power')}
        >
          {data.active ? 'Online' : 'Offline'}
        </Button>
      }
    >
      <LabeledList>
        <LabeledList.Item label="Intake Regulator">
          <NumberInput
            tickWhileDragging
            value={data.regulator * 100}
            unit="%"
            step={1}
            minValue={1}
            maxValue={100}
            onChange={(value) =>
              act('regulate', {
                regulate: value * 0.01,
              })
            }
          />
        </LabeledList.Item>
        <LabeledList.Item label="Turbine Integrity">
          <ProgressBar
            value={data.integrity}
            minValue={0}
            maxValue={100}
            ranges={{
              good: [60, 100],
              average: [40, 59],
              bad: [0, 39],
            }}
          />
        </LabeledList.Item>
        <LabeledList.Item label="Turbine Speed">
          {data.rpm} RPM
        </LabeledList.Item>
        <LabeledList.Item label="Max Turbine Speed">
          {data.max_rpm} RPM
        </LabeledList.Item>
        <LabeledList.Item label="Input Temperature">
          {data.temp} K
        </LabeledList.Item>
        <LabeledList.Item label="Max Temperature">
          {data.max_temperature} K
        </LabeledList.Item>
        <LabeledList.Item label="Generated Power">
          {formatPower(data.power)}
        </LabeledList.Item>
      </LabeledList>
    </Section>
  );
};

const OutOfService = (props) => {
  return (
    <Modal.Inline>
      <Stack fill vertical>
        <Stack.Item textAlign="center">
          <Box style={{ margin: 'auto' }} textAlign="center" width="300px">
            {
              'Parts not connected, close all mantainence panels/use a multitool on the rotor before trying again'
            }
          </Box>
        </Stack.Item>
      </Stack>
    </Modal.Inline>
  );
};

export const TurbineComputer = (props) => {
  const { data } = useBackend<TurbineInfo>();

  return (
    <Window width={310} height={240}>
      <Window.Content>
        {data.connected ? <TurbineDisplay /> : <OutOfService />}
      </Window.Content>
    </Window>
  );
};
