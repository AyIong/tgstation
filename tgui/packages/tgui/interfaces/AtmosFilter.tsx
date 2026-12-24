import {
  Button,
  LabeledList,
  NumberInput,
  Section,
} from 'tgui-modern/components';
import type { BooleanLike } from 'tgui-modern/react';

import { useBackend } from '../backend';
import { getGasLabel } from '../constants';
import { Window } from '../layouts';

type Data = {
  filter_types: Filter[];
  on: BooleanLike;
  rate: number;
  max_rate: number;
};

type Filter = {
  enabled: BooleanLike;
  gas_id: string;
};

export const AtmosFilter = (props) => {
  const { act, data } = useBackend<Data>();
  const { filter_types = [], on, rate, max_rate } = data;

  return (
    <Window width={440} height={240}>
      <Window.Content>
        <Section
          buttons={
            <Button
              startIcon={on ? 'power-off' : 'times'}
              selected={on}
              onClick={() => act('power')}
            >
              {on ? 'On' : 'Off'}
            </Button>
          }
          fill
          title="Gas Filter"
        >
          <LabeledList>
            <LabeledList.Item label="Transfer Rate">
              <NumberInput
                tickWhileDragging
                step={1}
                value={rate}
                width="63px"
                unit="L/s"
                minValue={0}
                maxValue={max_rate}
                onChange={(value) =>
                  act('rate', {
                    rate: value,
                  })
                }
              />
              <Button
                ml={1}
                startIcon="plus"
                disabled={rate === max_rate}
                onClick={() =>
                  act('rate', {
                    rate: 'max',
                  })
                }
              >
                Max
              </Button>
            </LabeledList.Item>
            <LabeledList.Item label="Filter Types">
              {filter_types.map(({ enabled, gas_id }, index) => (
                <Button
                  key={index}
                  startIcon={enabled ? 'check-square-o' : 'square-o'}
                  selected={enabled}
                  onClick={() =>
                    act('toggle_filter', {
                      val: gas_id,
                    })
                  }
                >
                  {getGasLabel(gas_id)}
                </Button>
              ))}
            </LabeledList.Item>
          </LabeledList>
        </Section>
      </Window.Content>
    </Window>
  );
};
