import {
  Box,
  Button,
  LabeledList,
  NumberInput,
  Section,
} from 'tgui-modern/components';

import { useBackend } from '../backend';
import { Window } from '../layouts';

export const MassDriverControl = (props) => {
  const { act, data } = useBackend();
  const { connected, minutes, seconds, timing, power, poddoor } = data;
  return (
    <Window width={300} height={connected ? 215 : 107}>
      <Window.Content>
        {!!connected && (
          <Section
            title="Auto Launch"
            buttons={
              <Button
                startIcon="clock-o"
                selected={timing}
                onClick={() => act('time')}
              >
                {timing ? 'Stop' : 'Start'}
              </Button>
            }
          >
            <Button
              startIcon="fast-backward"
              disabled={timing}
              onClick={() => act('input', { adjust: -30 })}
            />
            <Button
              startIcon="backward"
              disabled={timing}
              onClick={() => act('input', { adjust: -1 })}
            />{' '}
            {String(minutes).padStart(2, '0')}:
            {String(seconds).padStart(2, '0')}{' '}
            <Button
              startIcon="forward"
              disabled={timing}
              onClick={() => act('input', { adjust: 1 })}
            />
            <Button
              startIcon="fast-forward"
              disabled={timing}
              onClick={() => act('input', { adjust: 30 })}
            />
          </Section>
        )}
        <Section
          title="Controls"
          buttons={
            <Button
              startIcon="toggle-on"
              disabled={timing || !poddoor}
              onClick={() => act('door')}
            >
              Toggle Outer Door
            </Button>
          }
        >
          {(!!connected && (
            <>
              <LabeledList>
                <LabeledList.Item
                  label="Power Level"
                  buttons={
                    <Button
                      startIcon="bomb"
                      disabled={timing}
                      onClick={() => act('driver_test')}
                    >
                      Test Fire
                    </Button>
                  }
                >
                  <NumberInput
                    value={power}
                    width="40px"
                    step={1}
                    minValue={0.25}
                    maxValue={16}
                    onChange={(value) => {
                      return act('set_power', {
                        power: value,
                      });
                    }}
                  />
                </LabeledList.Item>
              </LabeledList>
              <Button
                fluid
                disabled={timing}
                mt={1.5}
                startIcon="arrow-up"
                textAlign="center"
                onClick={() => act('launch')}
              >
                Launch
              </Button>
            </>
          )) || <Box color="bad">No connected mass driver</Box>}
        </Section>
      </Window.Content>
    </Window>
  );
};
