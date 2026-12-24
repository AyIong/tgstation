import { Box, Button, LabeledList, Section } from 'tgui-modern/components';
import type { BooleanLike } from 'tgui-modern/react';

import { useBackend } from '../backend';
import { NtosWindow } from '../layouts';

type Data = {
  current_user: string;
  card_owner: string;
  paperamt: number;
  barcode_split: number;
  has_id_slot: BooleanLike;
};

export const NtosShipping = (props) => {
  return (
    <NtosWindow width={450} height={350}>
      <NtosWindow.Content scrollable>
        <ShippingHub />
        <ShippingOptions />
      </NtosWindow.Content>
    </NtosWindow>
  );
};

/** Returns information about the current user, available paper, etc */
const ShippingHub = (props) => {
  const { act, data } = useBackend<Data>();
  const { current_user, card_owner, paperamt, barcode_split } = data;

  return (
    <Section
      title="NTOS Shipping Hub."
      buttons={
        <Button startIcon="eject" onClick={() => act('ejectid')}>
          Eject Id
        </Button>
      }
    >
      <LabeledList>
        <LabeledList.Item label="Current User">
          {current_user || 'N/A'}
        </LabeledList.Item>
        <LabeledList.Item label="Inserted Card">
          {card_owner || 'N/A'}
        </LabeledList.Item>
        <LabeledList.Item label="Available Paper">{paperamt}</LabeledList.Item>
        <LabeledList.Item label="Profit on Sale">
          {barcode_split}%
        </LabeledList.Item>
      </LabeledList>
    </Section>
  );
};

/** Returns shipping options */
const ShippingOptions = (props) => {
  const { act, data } = useBackend<Data>();
  const { has_id_slot, current_user } = data;

  return (
    <Section title="Shipping Options">
      <Box>
        <Button
          startIcon="id-card"
          tooltip="The currently ID card will become the current user."
          tooltipPosition="right"
          disabled={!has_id_slot}
          onClick={() => act('selectid')}
        >
          Set Current ID
        </Button>
      </Box>
      <Box>
        <Button
          startIcon="print"
          tooltip="Print a barcode to use on a wrapped package."
          tooltipPosition="right"
          disabled={!current_user}
          onClick={() => act('print')}
        >
          Print Barcode
        </Button>
      </Box>
      <Box>
        <Button
          startIcon="tags"
          tooltip="Set how much profit you'd like on your package."
          tooltipPosition="right"
          onClick={() => act('setsplit')}
        >
          Set Profit Margin
        </Button>
      </Box>
      <Box>
        <Button startIcon="sync-alt" onClick={() => act('resetid')}>
          Reset ID
        </Button>
      </Box>
    </Section>
  );
};
