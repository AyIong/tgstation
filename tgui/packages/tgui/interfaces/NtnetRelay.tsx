import {
  AnimatedNumber,
  Box,
  Button,
  ProgressBar,
  Section,
} from 'tgui-modern/components';
import type { BooleanLike } from 'tgui-modern/react';

import { useBackend } from '../backend';
import { Window } from '../layouts';

type Data = {
  enabled: BooleanLike;
  dos_capacity: number;
  dos_overload: number;
  dos_crashed: BooleanLike;
};

const OUTAGE_WARNING = `This system is suffering temporary outage due to
overflow of traffic buffers. Until buffered traffic is processed, all
further requests will be dropped. Frequent occurences of this
error may indicate insufficient hardware capacity of your
network. Please contact your network planning department for
instructions on how to resolve this issue.`;

export const NtnetRelay = (props) => {
  const { act, data } = useBackend<Data>();
  const { enabled, dos_capacity, dos_overload, dos_crashed } = data;

  return (
    <Window title="NtNet Quantum Relay" width={400} height={300}>
      <Window.Content>
        <Section
          title="Network Buffer"
          buttons={
            <Button
              startIcon="power-off"
              selected={enabled}
              onClick={() => act('toggle')}
            >
              {enabled ? 'ENABLED' : 'DISABLED'}
            </Button>
          }
        >
          {!dos_crashed ? (
            <ProgressBar
              value={dos_overload}
              minValue={0}
              maxValue={dos_capacity}
            >
              <AnimatedNumber value={dos_overload} /> GQ
              {' / '}
              {dos_capacity} GQ
            </ProgressBar>
          ) : (
            <Box fontFamily="monospace">
              <Box fontSize="20px">NETWORK BUFFER OVERFLOW</Box>
              <Box fontSize="16px">OVERLOAD RECOVERY MODE</Box>
              <Box>{OUTAGE_WARNING}</Box>
              <Box fontSize="20px" color="bad">
                ADMINISTRATOR OVERRIDE
              </Box>
              <Box fontSize="16px" color="bad">
                CAUTION - DATA LOSS MAY OCCUR
              </Box>
              <Button
                startIcon="signal"
                mt={1}
                color="bad"
                onClick={() => act('restart')}
              >
                PURGE BUFFER
              </Button>
            </Box>
          )}
        </Section>
      </Window.Content>
    </Window>
  );
};
