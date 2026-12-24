import { Button, NumberInput, Section, Stack } from 'tgui-modern/components';
import { toFixed } from 'tgui-modern/math';

import { useBackend } from '../backend';
import { Window } from '../layouts';

type Data = {
  code: number;
  frequency: number;
  cooldown: number;
  minFrequency: number;
  maxFrequency: number;
};

export const Signaler = (props) => {
  const { act, data } = useBackend();
  return (
    <Window width={280} height={128}>
      <Window.Content>
        <SignalerContent />
      </Window.Content>
    </Window>
  );
};

export const SignalerContent = (props) => {
  const { act, data } = useBackend<Data>();
  const { code, frequency, cooldown, minFrequency, maxFrequency } = data;

  const color = 'rgba(13, 13, 213, 0.7)';
  const backColor = 'rgba(0, 0, 69, 0.5)';
  return (
    <Section>
      <Stack>
        <Stack.Item color="label">Frequency:</Stack.Item>
        <Stack.Item>
          <NumberInput
            tickWhileDragging
            unit="kHz"
            step={0.2}
            minValue={minFrequency / 10}
            maxValue={maxFrequency / 10}
            value={frequency / 10}
            format={(value) => toFixed(value, 1)}
            width="80px"
            onChange={(value) =>
              act('freq', {
                freq: value,
              })
            }
          />
        </Stack.Item>
        <Stack.Item>
          <Button
            ml={1.3}
            startIcon="sync"
            onClick={() =>
              act('reset', {
                reset: 'freq',
              })
            }
          >
            Reset
          </Button>
        </Stack.Item>
      </Stack>
      <Stack mt={0.6}>
        <Stack.Item pr={5.3} color="label">
          Code:
        </Stack.Item>
        <Stack.Item>
          <NumberInput
            tickWhileDragging
            step={1}
            minValue={1}
            maxValue={100}
            value={code}
            width="80px"
            onChange={(value) =>
              act('code', {
                code: value,
              })
            }
          />
        </Stack.Item>
        <Stack.Item>
          <Button
            ml={1.3}
            startIcon="sync"
            onClick={() =>
              act('reset', {
                reset: 'code',
              })
            }
          >
            Reset
          </Button>
        </Stack.Item>
      </Stack>
      <Stack mt={0.8}>
        <Stack.Item ml={10.5}>
          <Button
            mb={-0.1}
            fluid
            tooltip={cooldown && `Cooldown: ${cooldown * 0.1} seconds`}
            startIcon="arrow-up"
            textAlign="center"
            onClick={() => act('signal')}
          >
            Send Signal
          </Button>
        </Stack.Item>
      </Stack>
    </Section>
  );
};
