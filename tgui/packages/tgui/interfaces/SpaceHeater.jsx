import {
  Box,
  Button,
  Divider,
  LabeledList,
  NumberInput,
  ProgressBar,
  Section,
} from 'tgui-modern/components';
import { capitalize } from 'tgui-modern/string';

import { useBackend } from '../backend';
import { Window } from '../layouts';

export const SpaceHeater = (props) => {
  const { act, data } = useBackend();
  return (
    <Window width={400} height={305}>
      <Window.Content>
        <Section
          title="Power"
          buttons={
            <>
              {!!data.chemHacked && (
                <Button
                  startIcon="eject"
                  disabled={!data.beaker}
                  onClick={() => act('ejectBeaker')}
                >
                  Eject beaker
                </Button>
              )}
              <Button
                startIcon="eject"
                disabled={!data.hasPowercell || !data.open}
                onClick={() => act('eject')}
              >
                Eject Cell
              </Button>
              <Button
                startIcon={data.on ? 'power-off' : 'times'}
                selected={data.on}
                disabled={!data.hasPowercell}
                onClick={() => act('power')}
              >
                {data.on ? 'On' : 'Off'}
              </Button>
            </>
          }
        >
          <LabeledList>
            <LabeledList.Item label="Cell" color={!data.hasPowercell && 'bad'}>
              {(data.hasPowercell && (
                <ProgressBar
                  value={data.powerLevel / 100}
                  ranges={{
                    good: [0.6, Infinity],
                    average: [0.3, 0.6],
                    bad: [-Infinity, 0.3],
                  }}
                >
                  {`${data.powerLevel}%`}
                </ProgressBar>
              )) ||
                'None'}
            </LabeledList.Item>
          </LabeledList>
        </Section>
        <Section title="Thermostat">
          <LabeledList>
            <LabeledList.Item label="Current Temperature">
              <Box
                fontSize="18px"
                color={
                  Math.abs(data.targetTemp - data.currentTemp) > 50
                    ? 'bad'
                    : Math.abs(data.targetTemp - data.currentTemp) > 20
                      ? 'average'
                      : 'good'
                }
              >
                {data.currentTemp}°C
              </Box>
            </LabeledList.Item>
            <LabeledList.Item label="Target Temperature">
              {(data.open && (
                <NumberInput
                  value={parseFloat(data.targetTemp)}
                  width="65px"
                  unit="°C"
                  step={1}
                  minValue={data.minTemp}
                  maxValue={data.maxTemp}
                  onChange={(value) =>
                    act('target', {
                      target: value,
                    })
                  }
                />
              )) ||
                `${data.targetTemp}°C`}
            </LabeledList.Item>
            <LabeledList.Item label="Mode">
              {(!data.open && capitalize(data.mode)) || (
                <>
                  <Button
                    startIcon="thermometer-half"
                    selected={data.mode === 'auto'}
                    onClick={() =>
                      act('mode', {
                        mode: 'auto',
                      })
                    }
                  >
                    Auto
                  </Button>
                  <Button
                    startIcon="fire-alt"
                    selected={data.mode === 'heat'}
                    onClick={() =>
                      act('mode', {
                        mode: 'heat',
                      })
                    }
                  >
                    Heat
                  </Button>
                  <Button
                    startIcon="fan"
                    selected={data.mode === 'cool'}
                    onClick={() =>
                      act('mode', {
                        mode: 'cool',
                      })
                    }
                  >
                    Cool
                  </Button>
                </>
              )}
            </LabeledList.Item>
            <Divider />
          </LabeledList>
        </Section>
      </Window.Content>
    </Window>
  );
};
