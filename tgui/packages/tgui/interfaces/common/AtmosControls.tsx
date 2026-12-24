import {
  Button,
  LabeledList,
  NumberInput,
  Section,
} from 'tgui-modern/components';
import type { BooleanLike } from 'tgui-modern/react';
import { decodeHtmlEntities } from 'tgui-modern/string';

import { useBackend } from '../../backend';
import { getGasLabel } from '../../constants';

export type VentProps = {
  refID: string;
  long_name: string;
  power: BooleanLike;
  overclock: BooleanLike;
  integrity: number;
  checks: number;
  excheck: BooleanLike;
  incheck: BooleanLike;
  direction: number;
  external: number;
  internal: number;
  extdefault: number;
  intdefault: number;
};

export type ScrubberProps = {
  refID: string;
  long_name: string;
  power: BooleanLike;
  scrubbing: BooleanLike;
  widenet: BooleanLike;
  filter_types: {
    gas_id: string;
    gas_name: string;
    enabled: BooleanLike;
  }[];
};

export const Vent = (props: VentProps) => {
  const { act } = useBackend();
  const {
    refID,
    long_name,
    power,
    overclock,
    integrity,
    checks,
    excheck,
    incheck,
    direction,
    external,
    internal,
    extdefault,
    intdefault,
  } = props;
  return (
    <Section
      title={decodeHtmlEntities(long_name)}
      buttons={
        <>
          <Button
            startIcon={power ? 'power-off' : 'times'}
            selected={power}
            disabled={integrity <= 0}
            onClick={() =>
              act('power', {
                ref: refID,
                val: Number(!power),
              })
            }
          >
            {power ? 'On' : 'Off'}
          </Button>
          <Button
            startIcon="gauge-high"
            color={overclock ? 'green' : 'yellow'}
            disabled={integrity <= 0}
            onClick={() =>
              act('overclock', {
                ref: refID,
              })
            }
            tooltip={`${overclock ? 'Disable' : 'Enable'} overclocking`}
          />
        </>
      }
    >
      <LabeledList>
        <LabeledList.Item label="Integrity">
          <p
            title={
              'Overclocking will allow the vent to overpower extreme pressure conditions. However, it will also cause the vent to become damaged over time and eventually fail. The lower the integrity, the less effective the vent will be when in normal operation.'
            }
          >
            {(integrity * 100).toFixed(2)}%
          </p>
        </LabeledList.Item>
        <LabeledList.Item label="Mode">
          <Button
            startIcon="sign-in-alt"
            color={!direction && 'danger'}
            onClick={() =>
              act('direction', {
                ref: refID,
                val: Number(!direction),
              })
            }
          >
            {direction ? 'Pressurizing' : 'Siphoning'}
          </Button>
        </LabeledList.Item>
        <LabeledList.Item label="Pressure Regulator">
          <Button
            startIcon="sign-in-alt"
            selected={incheck}
            onClick={() =>
              act('incheck', {
                ref: refID,
                val: checks,
              })
            }
          >
            Internal
          </Button>
          <Button
            startIcon="sign-out-alt"
            selected={excheck}
            onClick={() =>
              act('excheck', {
                ref: refID,
                val: checks,
              })
            }
          >
            External
          </Button>
        </LabeledList.Item>
        {!!incheck && (
          <LabeledList.Item label="Internal Target">
            <NumberInput
              value={Math.round(internal)}
              unit="kPa"
              width="75px"
              minValue={0}
              step={10}
              maxValue={5066}
              onChange={(value) =>
                act('set_internal_pressure', {
                  ref: refID,
                  value,
                })
              }
            />
            <Button
              startIcon="undo"
              disabled={intdefault}
              onClick={() =>
                act('reset_internal_pressure', {
                  ref: refID,
                })
              }
            >
              Reset
            </Button>
          </LabeledList.Item>
        )}
        {!!excheck && (
          <LabeledList.Item label="External Target">
            <NumberInput
              value={Math.round(external)}
              unit="kPa"
              width="75px"
              minValue={0}
              step={10}
              maxValue={5066}
              onChange={(value) =>
                act('set_external_pressure', {
                  ref: refID,
                  value,
                })
              }
            />
            <Button
              startIcon="undo"
              disabled={extdefault}
              onClick={() =>
                act('reset_external_pressure', {
                  ref: refID,
                })
              }
            >
              Reset
            </Button>
          </LabeledList.Item>
        )}
      </LabeledList>
    </Section>
  );
};

export const Scrubber = (props: ScrubberProps) => {
  const { act } = useBackend();
  const { long_name, power, scrubbing, refID, widenet, filter_types } = props;
  return (
    <Section
      title={decodeHtmlEntities(long_name)}
      buttons={
        <Button
          startIcon={power ? 'power-off' : 'times'}
          selected={power}
          onClick={() =>
            act('power', {
              ref: refID,
              val: Number(!power),
            })
          }
        >
          {power ? 'On' : 'Off'}
        </Button>
      }
    >
      <LabeledList>
        <LabeledList.Item label="Mode">
          <Button
            startIcon={scrubbing ? 'filter' : 'sign-in-alt'}
            color={!scrubbing && 'danger'}
            onClick={() =>
              act('scrubbing', {
                ref: refID,
                val: Number(!scrubbing),
              })
            }
          >
            {scrubbing ? 'Scrubbing' : 'Siphoning'}
          </Button>
          <Button
            startIcon={widenet ? 'expand' : 'compress'}
            selected={widenet}
            onClick={() =>
              act('widenet', {
                ref: refID,
                val: Number(!widenet),
              })
            }
          >
            {widenet ? 'Expanded range' : 'Normal range'}
          </Button>
        </LabeledList.Item>
        <LabeledList.Item label="Filters">
          {(scrubbing &&
            filter_types.map((filter) => (
              <Button
                key={filter.gas_id}
                startIcon={filter.enabled ? 'check-square-o' : 'square-o'}
                tooltip={filter.gas_name}
                selected={filter.enabled}
                onClick={() =>
                  act('toggle_filter', {
                    ref: refID,
                    val: filter.gas_id,
                  })
                }
              >
                {getGasLabel(filter.gas_id, filter.gas_name)}
              </Button>
            ))) ||
            'N/A'}
        </LabeledList.Item>
      </LabeledList>
    </Section>
  );
};
