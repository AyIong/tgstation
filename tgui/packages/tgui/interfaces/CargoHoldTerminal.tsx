import {
  AnimatedNumber,
  Box,
  Button,
  LabeledList,
  Section,
} from 'tgui-modern/components';
import type { BooleanLike } from 'tgui-modern/react';

import { useBackend } from '../backend';
import { Window } from '../layouts';

type Data = {
  points: number;
  pad: string;
  sending: BooleanLike;
  status_report: string;
};

export const CargoHoldTerminal = (props) => {
  const { act, data } = useBackend<Data>();
  const { points, pad, sending, status_report } = data;

  return (
    <Window width={600} height={230}>
      <Window.Content scrollable>
        <Section>
          <LabeledList>
            <LabeledList.Item label="Current Cargo Value">
              <Box inline bold>
                <AnimatedNumber value={Math.round(points)} /> credits
              </Box>
            </LabeledList.Item>
          </LabeledList>
        </Section>
        <Section
          title="Cargo Pad"
          buttons={
            <>
              <Button
                startIcon="sync"
                disabled={!pad}
                onClick={() => act('recalc')}
              >
                Recalculate Value
              </Button>
              <Button
                startIcon={sending ? 'times' : 'arrow-up'}
                selected={sending}
                disabled={!pad}
                onClick={() => act(sending ? 'stop' : 'send')}
              >
                {sending ? 'Stop Sending' : 'Send Goods'}
              </Button>
            </>
          }
        >
          <LabeledList>
            <LabeledList.Item label="Status" color={pad ? 'good' : 'bad'}>
              {pad ? 'Online' : 'Not Found'}
            </LabeledList.Item>
            <LabeledList.Item label="Cargo Report">
              {status_report}
            </LabeledList.Item>
          </LabeledList>
        </Section>
      </Window.Content>
    </Window>
  );
};
