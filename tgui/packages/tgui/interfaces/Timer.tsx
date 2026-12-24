import { Button, Section } from 'tgui-modern/components';
import type { BooleanLike } from 'tgui-modern/react';

import { useBackend } from '../backend';
import { Window } from '../layouts';

type Data = {
  minutes: number;
  seconds: number;
  timing: BooleanLike;
  loop: BooleanLike;
};

export const Timer = (props) => {
  const { act, data } = useBackend<Data>();
  const { timing, loop } = data;

  return (
    <Window width={275} height={115}>
      <Window.Content>
        <Section
          title="Timing Unit"
          buttons={
            <>
              <Button
                startIcon="sync"
                selected={loop}
                onClick={() => act('repeat')}
              >
                {loop ? 'Repeating' : 'Repeat'}
              </Button>
              <Button
                startIcon="clock-o"
                selected={timing}
                onClick={() => act('time')}
              >
                {timing ? 'Stop' : 'Start'}
              </Button>
            </>
          }
        >
          <TimerContent />
        </Section>
      </Window.Content>
    </Window>
  );
};

/** Displays a few more buttons to control the timer. */
const TimerContent = (props) => {
  const { act, data } = useBackend<Data>();
  const { minutes, seconds, timing } = data;

  return (
    <>
      <Button
        startIcon="fast-backward"
        disabled={timing}
        onClick={() => act('input', { adjust: -30 })}
      />
      <Button
        startIcon="backward"
        disabled={timing}
        onClick={() => act('input', { adjust: -1 })}
      />
      {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}{' '}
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
    </>
  );
};
