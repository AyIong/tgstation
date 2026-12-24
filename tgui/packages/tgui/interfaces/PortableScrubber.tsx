import { Button, Section } from 'tgui-modern/components';
import type { BooleanLike } from 'tgui-modern/react';

import { useBackend } from '../backend';
import { getGasLabel } from '../constants';
import { Window } from '../layouts';
import { PortableBasicInfo } from './common/PortableAtmos';

type Data = {
  filterTypes: Filter[];
};

type Filter = {
  id: string;
  enabled: BooleanLike;
  gasId: string;
  gasName: string;
};

export const PortableScrubber = (props) => {
  const { act, data } = useBackend<Data>();
  const { filterTypes = [] } = data;

  return (
    <Window width={320} height={420}>
      <Window.Content>
        <PortableBasicInfo />
        <Section title="Filters">
          {filterTypes.map((filter) => (
            <Button
              key={filter.id}
              startIcon={filter.enabled ? 'check-square-o' : 'square-o'}
              selected={filter.enabled}
              onClick={() =>
                act('toggle_filter', {
                  val: filter.gasId,
                })
              }
            >
              {getGasLabel(filter.gasId, filter.gasName)}
            </Button>
          ))}
        </Section>
      </Window.Content>
    </Window>
  );
};
