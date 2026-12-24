import {
  Button,
  NoticeBox,
  ProgressBar,
  Section,
  Stack,
} from 'tgui-modern/components';
import { toFixed } from 'tgui-modern/math';

import { useBackend } from '../backend';
import { Window } from '../layouts';

type BorgHypoContext = {
  maxVolume: number;
  theme: string;
  reagents: Reagent[];
  selectedReagent: string;
};

type Reagent = {
  name: string;
  volume: number;
  description: string;
};

export const BorgHypo = (props) => {
  const { data } = useBackend<BorgHypoContext>();
  const { maxVolume, theme, reagents, selectedReagent } = data;

  const dynamicHeight = reagents.length * 25 + 60;

  return (
    <Window width={400} height={dynamicHeight} theme={theme}>
      <Window.Content>
        <Section>
          <ReagentDisplay
            reagents={reagents}
            selected={selectedReagent}
            maxVolume={maxVolume}
          />
        </Section>
      </Window.Content>
    </Window>
  );
};

const ReagentDisplay = (props) => {
  const { act } = useBackend();
  const { reagents, selected, maxVolume } = props;
  if (reagents.length === 0) {
    return <NoticeBox>No reagents available!</NoticeBox>;
  }
  return reagents.map((reagent) => (
    <Stack key={reagent.name} m={0.5}>
      <Stack.Item grow>
        <ProgressBar value={reagent.volume / maxVolume}>
          <Stack>
            <Stack.Item grow textAlign={'left'}>
              {reagent.name}
            </Stack.Item>
            <Stack.Item>{`${toFixed(reagent.volume)}u`}</Stack.Item>
          </Stack>
        </ProgressBar>
      </Stack.Item>
      <Stack.Item mx={1}>
        <Button
          startIcon="info-circle"
          textAlign={'center'}
          tooltip={reagent.description}
        />
      </Stack.Item>
      <Stack.Item textAlign={'right'}>
        <Button
          startIcon="syringe"
          color={reagent.name === selected ? 'green' : 'primary'}
          textAlign={'center'}
          onClick={() => act(reagent.name)}
        >
          Select
        </Button>
      </Stack.Item>
    </Stack>
  ));
};
