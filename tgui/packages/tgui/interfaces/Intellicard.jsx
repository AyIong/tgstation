import {
  BlockQuote,
  Button,
  LabeledList,
  ProgressBar,
  Section,
} from 'tgui-modern/components';

import { useBackend } from '../backend';
import { Window } from '../layouts';

export const Intellicard = (props) => {
  const { act, data } = useBackend();
  const {
    name,
    isDead,
    isBraindead,
    health,
    wireless,
    radio,
    wiping,
    laws = [],
  } = data;
  const offline = isDead || isBraindead;
  return (
    <Window width={500} height={500}>
      <Window.Content scrollable>
        <Section
          title={name || 'Empty Card'}
          buttons={
            !!name && (
              <Button
                startIcon="trash"
                disabled={isDead}
                onClick={() => act('wipe')}
              >
                {wiping ? 'Stop Wiping' : 'Wipe'}
              </Button>
            )
          }
        >
          {!!name && (
            <LabeledList>
              <LabeledList.Item label="Status" color={offline ? 'bad' : 'good'}>
                {offline ? 'Offline' : 'Operation'}
              </LabeledList.Item>
              <LabeledList.Item label="Software Integrity">
                <ProgressBar
                  value={health}
                  minValue={0}
                  maxValue={100}
                  ranges={{
                    good: [70, Infinity],
                    average: [50, 70],
                    bad: [-Infinity, 50],
                  }}
                />
              </LabeledList.Item>
              <LabeledList.Item label="Settings">
                <Button
                  startIcon="signal"
                  selected={wireless}
                  onClick={() => act('wireless')}
                >
                  Wireless Activity
                </Button>
                <Button
                  startIcon="microphone"
                  selected={radio}
                  onClick={() => act('radio')}
                >
                  Subspace Radio
                </Button>
              </LabeledList.Item>
              <LabeledList.Item label="Laws">
                {laws.map((law) => (
                  <BlockQuote key={law}>{law}</BlockQuote>
                ))}
              </LabeledList.Item>
            </LabeledList>
          )}
        </Section>
      </Window.Content>
    </Window>
  );
};
