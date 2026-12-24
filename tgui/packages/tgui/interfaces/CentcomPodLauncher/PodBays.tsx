import { Button, Section } from 'tgui-modern/components';

import { useBackend } from '../../backend';
import { BAYS } from './constants';
import type { PodLauncherData } from './types';

export function PodBays(props) {
  const { act, data } = useBackend<PodLauncherData>();
  const { bayNumber } = data;

  return (
    <Section
      buttons={
        <>
          <Button
            variant="transparent"
            startIcon="trash"
            onClick={() => act('clearBay')}
            tooltip={`
              Clears everything
              from the selected bay`}
            tooltipPosition="top"
            tooltipAlign="end"
          />
          <Button
            variant="transparent"
            startIcon="question"
            tooltip={`
              Each option corresponds
              to an area on centcom.
              Launched pods will
              be filled with items
              in these areas according
              to the "Load from Bay"
              options at the top left.`}
            tooltipPosition="top"
            tooltipAlign="end"
          />
        </>
      }
      fill
      title="Bay"
    >
      {BAYS.map((bay, i) => (
        <Button
          key={i}
          onClick={() => act('switchBay', { bayNumber: `${i + 1}` })}
          selected={bayNumber === `${i + 1}`}
          tooltipPosition="bottom"
          tooltipAlign="end"
        >
          {bay.title}
        </Button>
      ))}
    </Section>
  );
}
