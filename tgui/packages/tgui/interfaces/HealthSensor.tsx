import {
  AnimatedNumber,
  Button,
  ProgressBar,
  Section,
} from 'tgui-modern/components';
import type { BooleanLike } from 'tgui-modern/react';

import { useBackend } from '../backend';
import { Window } from '../layouts';

type Data = {
  health: number;
  scanning: BooleanLike;
  target: BooleanLike;
};

export const HealthSensor = (props) => {
  const { act, data } = useBackend<Data>();
  const { health, scanning, target } = data;

  return (
    <Window width={360} height={115}>
      <Window.Content>
        <Section
          title="Health Sensor"
          buttons={
            <>
              <Button
                startIcon={scanning ? 'power-off' : 'times'}
                selected={scanning}
                onClick={() => act('scanning')}
              >
                {scanning ? 'On' : 'Off'}
              </Button>
              <Button
                startIcon={target ? 'skull' : 'heartbeat'}
                color="red"
                onClick={() => act('target')}
              >
                {target ? 'Checking for Death' : 'Checking for Crit'}
              </Button>
            </>
          }
        >
          {health !== undefined && (
            <ProgressBar
              value={scanning ? health / 100 : 0}
              ranges={{
                good: [0.5, Infinity],
                average: [0.2, 0.5],
                bad: [-Infinity, 0.2],
              }}
            >
              {scanning ? <AnimatedNumber value={health} /> : 'Off'}
            </ProgressBar>
          )}
        </Section>
      </Window.Content>
    </Window>
  );
};
