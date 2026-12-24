import { Button, LabeledList, Section } from 'tgui-modern/components';

import { useBackend } from '../backend';
import { Window } from '../layouts';

export const ProximitySensor = (props) => {
  const { act, data } = useBackend();
  const { minutes, seconds, timing, scanning, sensitivity } = data;
  return (
    <Window width={250} height={185}>
      <Window.Content>
        <Section>
          <LabeledList>
            <LabeledList.Item label="Status">
              <Button
                startIcon={scanning ? 'lock' : 'unlock'}
                selected={scanning}
                onClick={() => act('scanning')}
              >
                {scanning ? 'Armed' : 'Not Armed'}
              </Button>
            </LabeledList.Item>
            <LabeledList.Item label="Detection Range">
              <Button
                startIcon="backward"
                disabled={scanning}
                onClick={() => act('sense', { range: -1 })}
              />{' '}
              {String(sensitivity).padStart(1, '1')}{' '}
              <Button
                startIcon="forward"
                disabled={scanning}
                onClick={() => act('sense', { range: 1 })}
              />
            </LabeledList.Item>
          </LabeledList>
        </Section>
        <Section
          title="Auto Arm"
          buttons={
            <Button
              startIcon="clock-o"
              selected={timing}
              disabled={scanning}
              onClick={() => act('time')}
            >
              {timing ? 'Stop' : 'Start'}
            </Button>
          }
        >
          <Button
            startIcon="fast-backward"
            disabled={scanning || timing}
            onClick={() => act('input', { adjust: -30 })}
          />
          <Button
            startIcon="backward"
            disabled={scanning || timing}
            onClick={() => act('input', { adjust: -1 })}
          />{' '}
          {String(minutes).padStart(2, '0')}:{String(seconds).padStart(2, '0')}{' '}
          <Button
            startIcon="forward"
            disabled={scanning || timing}
            onClick={() => act('input', { adjust: 1 })}
          />
          <Button
            startIcon="fast-forward"
            disabled={scanning || timing}
            onClick={() => act('input', { adjust: 30 })}
          />
        </Section>
      </Window.Content>
    </Window>
  );
};
