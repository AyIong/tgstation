import { Button, Section } from 'tgui-modern/components';
import type { BooleanLike } from 'tgui-modern/react';

import { useBackend } from '../backend';
import { Window } from '../layouts';

// BANDASTATION EDIT START - Verbose presets
type Data = {
  timing: BooleanLike;
  minutes: number;
  seconds: number;
  flash_charging: BooleanLike;
  presets: Presets;
};

type Presets = {
  short: number;
  medium: number;
  long: number;
};
// BANDASTATION EDIT END

export const BrigTimer = (props) => {
  const { act, data } = useBackend<Data>();
  const { timing, minutes, seconds, flash_charging } = data;
  return (
    <Window width={300} height={138}>
      <Window.Content scrollable>
        <Section
          title="Cell Timer"
          buttons={
            <>
              <Button
                startIcon="clock-o"
                selected={timing}
                onClick={() => act(timing ? 'stop' : 'start')}
              >
                {timing ? 'Stop' : 'Start'}
              </Button>
              <Button
                startIcon="lightbulb-o"
                disabled={flash_charging}
                onClick={() => act('flash')}
              >
                {flash_charging ? 'Recharging' : 'Flash'}
              </Button>
            </>
          }
        >
          <Button
            startIcon="fast-backward"
            onClick={() => act('time', { adjust: -600 })}
          />
          <Button
            startIcon="backward"
            onClick={() => act('time', { adjust: -100 })}
          />{' '}
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}{' '}
          <Button
            startIcon="forward"
            onClick={() => act('time', { adjust: 100 })}
          />
          <Button
            startIcon="fast-forward"
            onClick={() => act('time', { adjust: 600 })}
          />
          <br />
          <Button
            startIcon="hourglass-start"
            onClick={() => act('preset', { preset: 'short' })}
          >{`${data.presets.short}m`}</Button>
          <Button
            startIcon="hourglass-start"
            onClick={() => act('preset', { preset: 'medium' })}
          >{`${data.presets.medium}m`}</Button>
          <Button
            startIcon="hourglass-start"
            onClick={() => act('preset', { preset: 'long' })}
          >{`${data.presets.long}m`}</Button>
        </Section>
      </Window.Content>
    </Window>
  );
};
