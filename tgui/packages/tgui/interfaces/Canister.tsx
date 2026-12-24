import {
  Box,
  Button,
  Icon,
  Knob,
  LabeledControls,
  LabeledList,
  RoundGauge,
  Section,
  Stack,
  Tooltip,
} from 'tgui-modern/components';
import { formatSiUnit } from 'tgui-modern/format';
import { toFixed } from 'tgui-modern/math';
import type { BooleanLike } from 'tgui-modern/react';

import { useBackend } from '../backend';
import { Window } from '../layouts';

const formatPressure = (value: number) => {
  if (value < 10000) {
    return `${toFixed(value)} kPa`;
  }
  return formatSiUnit(value * 1000, 1, 'Pa');
};

type HoldingTank = {
  name: string;
  tankPressure: number;
};

type Data = {
  portConnected: BooleanLike;
  tankPressure: number;
  releasePressure: number;
  defaultReleasePressure: number;
  minReleasePressure: number;
  maxReleasePressure: number;
  hasHypernobCrystal: BooleanLike;
  cellCharge: number;
  pressureLimit: number;
  valveOpen: BooleanLike;
  holdingTank: HoldingTank;
  holdingTankLeakPressure: number;
  holdingTankFragPressure: number;
  shielding: BooleanLike;
  reactionSuppressionEnabled: BooleanLike;
};

export const Canister = (props) => {
  const { act, data } = useBackend<Data>();
  const {
    shielding,
    holdingTank,
    pressureLimit,
    valveOpen,
    tankPressure,
    releasePressure,
    defaultReleasePressure,
    minReleasePressure,
    maxReleasePressure,
    portConnected,
    cellCharge,
    hasHypernobCrystal,
    reactionSuppressionEnabled,
    holdingTankFragPressure,
    holdingTankLeakPressure,
  } = data;

  return (
    <Window width={350} height={335}>
      <Window.Content>
        <Stack direction="column" height="100%">
          <Stack.Item mb={1}>
            <Section
              title="Canister"
              buttons={
                <>
                  <Button
                    startIcon={shielding ? 'power-off' : 'times'}
                    selected={shielding}
                    onClick={() => act('shielding')}
                  >
                    {shielding ? 'Shielding-ON' : 'Shielding-OFF'}
                  </Button>
                  <Button startIcon="pencil-alt" onClick={() => act('relabel')}>
                    Relabel
                  </Button>
                  <Button startIcon="palette" onClick={() => act('recolor')} />
                </>
              }
            >
              <LabeledControls>
                <LabeledControls.Item minWidth="66px" label="Pressure">
                  <RoundGauge
                    size={1.75}
                    value={tankPressure}
                    minValue={0}
                    maxValue={pressureLimit}
                    alertAfter={pressureLimit * 0.7}
                    ranges={{
                      good: [0, pressureLimit * 0.7],
                      average: [pressureLimit * 0.7, pressureLimit * 0.85],
                      bad: [pressureLimit * 0.85, pressureLimit],
                    }}
                    format={formatPressure}
                  />
                </LabeledControls.Item>
                <LabeledControls.Item label="Regulator">
                  <Box position="relative" left="-8px">
                    <Knob
                      size={1.25}
                      color={!!valveOpen && 'yellow'}
                      value={releasePressure}
                      unit="kPa"
                      minValue={minReleasePressure}
                      maxValue={maxReleasePressure}
                      step={5}
                      onChange={(value, e) =>
                        act('pressure', {
                          pressure: value,
                        })
                      }
                    />
                    <Button
                      fluid
                      position="absolute"
                      top="-2px"
                      right="-20px"
                      variant="transparent"
                      startIcon="fast-forward"
                      onClick={() =>
                        act('pressure', {
                          pressure: maxReleasePressure,
                        })
                      }
                    />
                    <Button
                      fluid
                      position="absolute"
                      top="16px"
                      right="-20px"
                      variant="transparent"
                      startIcon="undo"
                      onClick={() =>
                        act('pressure', {
                          pressure: defaultReleasePressure,
                        })
                      }
                    />
                  </Box>
                </LabeledControls.Item>
                <LabeledControls.Item label="Valve">
                  <Button
                    my={0.5}
                    width="50px"
                    lineHeight={2}
                    fontSize="11px"
                    color={
                      valveOpen ? (holdingTank ? 'caution' : 'danger') : null
                    }
                    onClick={() => act('valve')}
                  >
                    {valveOpen ? 'Open' : 'Closed'}
                  </Button>
                </LabeledControls.Item>
                <LabeledControls.Item mr={1} label="Port">
                  <Tooltip
                    content={portConnected ? 'Connected' : 'Disconnected'}
                    position="top"
                  >
                    <Box position="relative">
                      <Icon
                        size={1.25}
                        name={portConnected ? 'plug' : 'times'}
                        color={portConnected ? 'good' : 'bad'}
                      />
                    </Box>
                  </Tooltip>
                </LabeledControls.Item>
              </LabeledControls>
            </Section>
            <Section>
              <LabeledList>
                <LabeledList.Item label="Cell Charge">
                  {cellCharge > 0 ? `${cellCharge}%` : 'Missing Cell'}
                </LabeledList.Item>
                {!!hasHypernobCrystal && (
                  <LabeledList.Item label="Reaction Suppression">
                    <Button
                      startIcon={
                        reactionSuppressionEnabled ? 'snowflake' : 'times'
                      }
                      selected={reactionSuppressionEnabled}
                      onClick={() => act('reaction_suppression')}
                    >
                      {reactionSuppressionEnabled ? 'Enabled' : 'Disabled'}
                    </Button>
                  </LabeledList.Item>
                )}
              </LabeledList>
            </Section>
          </Stack.Item>
          <Stack.Item grow={1}>
            <Section
              height="100%"
              title="Holding Tank"
              buttons={
                !!holdingTank && (
                  <Button
                    startIcon="eject"
                    color={valveOpen && 'danger'}
                    onClick={() => act('eject')}
                  >
                    Eject
                  </Button>
                )
              }
            >
              {!!holdingTank && (
                <LabeledList>
                  <LabeledList.Item label="Label">
                    {holdingTank.name}
                  </LabeledList.Item>
                  <LabeledList.Item label="Pressure">
                    <RoundGauge
                      value={holdingTank.tankPressure}
                      minValue={0}
                      maxValue={holdingTankFragPressure * 1.15}
                      alertAfter={holdingTankLeakPressure}
                      ranges={{
                        good: [0, holdingTankLeakPressure],
                        average: [
                          holdingTankLeakPressure,
                          holdingTankFragPressure,
                        ],
                        bad: [
                          holdingTankFragPressure,
                          holdingTankFragPressure * 1.15,
                        ],
                      }}
                      format={formatPressure}
                      size={1.75}
                    />
                  </LabeledList.Item>
                </LabeledList>
              )}
              {!holdingTank && <Box color="average">No Holding Tank</Box>}
            </Section>
          </Stack.Item>
        </Stack>
      </Window.Content>
    </Window>
  );
};
