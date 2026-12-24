import {
  Button,
  LabeledList,
  ProgressBar,
  Section,
} from 'tgui-modern/components';
import { toFixed } from 'tgui-modern/math';
import type { BooleanLike } from 'tgui-modern/react';

import { useBackend } from '../backend';
import { Window } from '../layouts';

type Data = {
  doorstatus: BooleanLike;
  stored: number;
  max: number;
};

export const VaultController = (props) => {
  const { act, data } = useBackend<Data>();
  const { doorstatus, stored, max } = data;

  return (
    <Window width={300} height={120}>
      <Window.Content>
        <Section
          title="Lock Status: "
          buttons={
            <Button
              startIcon={doorstatus ? 'lock' : 'unlock'}
              disabled={stored < max}
              onClick={() => act('togglelock')}
            >
              {doorstatus ? 'Locked' : 'Unlocked'}
            </Button>
          }
        >
          <VaultList />
        </Section>
      </Window.Content>
    </Window>
  );
};

/** Displays info about the vault in a labeledlist */
const VaultList = (props) => {
  const { data } = useBackend<Data>();
  const { stored, max } = data;

  return (
    <LabeledList>
      <LabeledList.Item label="Charge">
        <ProgressBar
          value={stored / max}
          ranges={{
            good: [1, Infinity],
            average: [0.3, 1],
            bad: [-Infinity, 0.3],
          }}
        >
          {`${toFixed(stored / 1000)} / ${toFixed(max / 1000)} kW`}
        </ProgressBar>
      </LabeledList.Item>
    </LabeledList>
  );
};
