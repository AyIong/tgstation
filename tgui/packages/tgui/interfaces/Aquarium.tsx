import {
  Box,
  Button,
  Dimmer,
  DmIcon,
  Dropdown,
  Icon,
  Knob,
  LabeledList,
  NumberInput,
  Section,
  Stack,
  Tooltip,
} from 'tgui-modern/components';
import type { BooleanLike } from 'tgui-modern/react';
import { capitalizeFirst } from 'tgui-modern/string';

import { useBackend } from '../backend';
import { Window } from '../layouts';

type Data = {
  temperature: number;
  fluidType: string;
  lockedFluidTemp: BooleanLike;
  minTemperature: number;
  maxTemperature: number;
  fluidTypes: string[];
  fishData: FishData[];
  propData: PropData[];
  safe_mode: BooleanLike;
  feedingInterval: number;
  heartIcon: string;
  heartIconState: string;
  heartEmptyIconState: string;
  currentMode: string;
  currentTooltip: string;
  aquariumModes: string[];
};

type FishData = {
  fish_ref: string;
  fish_name: string;
  fish_happiness: number;
  fish_icon: string;
  fish_icon_state: string;
  fish_alive: BooleanLike;
};

type PropData = {
  prop_ref: string;
  prop_name: string;
  prop_icon: string;
  prop_icon_state: string;
};

export const Aquarium = (props) => {
  const { data } = useBackend<Data>();
  const { fishData } = data;

  return (
    <Window width={765} height={500} theme="ntos">
      <Window.Content>
        <Stack vertical fill>
          <Stack.Item>
            <Settings />
          </Stack.Item>
          <Stack.Item grow>
            <Stack>
              <Stack.Item height="300px" width="75%">
                <Section fill title="Fish" scrollable>
                  <Stack wrap>
                    {fishData.map((fish) => (
                      <Stack.Item
                        width="44%"
                        height="100px"
                        ml={1}
                        key={fish.fish_ref}
                        style={{
                          background: 'rgba(36, 50, 67, 0.5)',
                          padding: '5px 5px',
                          borderRadius: '1em',
                          border: '3px solid #574e82',
                        }}
                      >
                        <FishInfo fish={fish} />
                      </Stack.Item>
                    ))}
                  </Stack>
                </Section>
              </Stack.Item>
              <Stack.Item ml={1} grow>
                <PropTypes />
              </Stack.Item>
            </Stack>
          </Stack.Item>
        </Stack>
      </Window.Content>
    </Window>
  );
};

type FishInfoProps = {
  fish: FishData;
};

const FishInfo = (props: FishInfoProps) => {
  const { act } = useBackend<Data>();
  const { fish } = props;

  return (
    <Stack vertical>
      <Stack.Item>
        <Stack>
          <Stack.Item width="40px">
            <DmIcon
              style={{ borderRadius: '1em', background: '#151326' }}
              icon={fish.fish_icon}
              icon_state={fish.fish_icon_state}
              height="40px"
              width="40px"
            />
          </Stack.Item>
          <Stack.Item grow>
            <Stack vertical>
              <Stack.Item
                ml={1}
                style={{ fontSize: '13px', fontWeight: 'bold' }}
              >
                {fish.fish_name}
              </Stack.Item>
              <Stack.Item mt={fish.fish_alive ? -4 : 1}>
                {fish.fish_alive ? (
                  <CalculateHappiness happiness={fish.fish_happiness} />
                ) : (
                  <Icon ml={2} name="skull-crossbones" textColor="white" />
                )}
              </Stack.Item>
            </Stack>
          </Stack.Item>
          <Stack.Item>
            <Stack>
              <Button
                fluid
                startIcon="arrow-up"
                variant="transparent"
                onClick={() =>
                  act('remove_item', {
                    item_reference: fish.fish_ref,
                  })
                }
              />
            </Stack>
          </Stack.Item>
        </Stack>
      </Stack.Item>
      <Stack.Item grow>
        <Stack>
          <Stack.Item width="50%">
            <Button
              textAlign="center"
              mt={1}
              fluid
              variant="transparent"
              startIcon="paw"
              style={{
                padding: '3px',
                borderRadius: '1em',
                background: '#151326',
              }}
              onClick={() =>
                act('pet_fish', {
                  fish_reference: fish.fish_ref,
                })
              }
            >
              Pet
            </Button>
          </Stack.Item>
          <Stack.Item width="50%">
            <Button.Input
              textAlign="center"
              mt={1}
              ml={1}
              fluid
              startIcon="keyboard"
              buttonText="Rename"
              variant="transparent"
              onCommit={(value) => {
                act('rename_fish', {
                  fish_reference: fish.fish_ref,
                  chosen_name: value,
                });
              }}
              style={{
                padding: '3px',
                borderRadius: '1em',
                background: '#151326',
              }}
              value={fish.fish_name}
            />
          </Stack.Item>
        </Stack>
      </Stack.Item>
    </Stack>
  );
};

const PropTypes = (props) => {
  const { act, data } = useBackend<Data>();
  const { propData } = data;

  return (
    <Section scrollable fill title="Props">
      <Stack vertical>
        {propData.map((prop) => (
          <Stack.Item className="candystripe" key={prop.prop_ref}>
            <Button
              fluid
              variant="transparent"
              onClick={() =>
                act('remove_item', {
                  item_reference: prop.prop_ref,
                })
              }
            >
              <Stack>
                <Stack.Item>
                  <DmIcon
                    icon={prop.prop_icon}
                    icon_state={prop.prop_icon_state}
                    height="40px"
                    width="40px"
                  />
                </Stack.Item>
                <Stack.Item
                  ml={1}
                  mt={1}
                  style={{ fontSize: '11px', fontWeight: 'bold' }}
                >
                  {capitalizeFirst(prop.prop_name)}
                </Stack.Item>
              </Stack>
            </Button>
          </Stack.Item>
        ))}
      </Stack>
    </Section>
  );
};

const CalculateHappiness = (props) => {
  const { data } = useBackend<Data>();
  const { heartIcon } = data;
  const { happiness } = props;

  return (
    <Box>
      {Array.from({ length: 5 }, (_, index) => (
        <DmIcon
          key={index}
          ml={index === 0 ? 0 : -6}
          icon={heartIcon}
          icon_state={happiness >= index ? 'full_heart' : 'empty_heart'}
          height="48px"
          width="48px"
        />
      ))}
    </Box>
  );
};

const Settings = (props) => {
  const { act, data } = useBackend<Data>();
  const {
    temperature,
    minTemperature,
    maxTemperature,
    fluidTypes,
    fluidType,
    safe_mode,
    feedingInterval,
    lockedFluidTemp,
    currentMode,
    currentTooltip,
    aquariumModes,
  } = data;

  return (
    <Stack fill>
      <Stack.Item grow>
        <Section fill title="Temperature">
          {!!lockedFluidTemp && <LockedSection />}
          <Knob
            mt={3}
            size={1.5}
            mb={1}
            value={temperature}
            unit="K"
            minValue={minTemperature}
            maxValue={maxTemperature}
            step={1}
            onChange={(value) =>
              act('temperature', {
                temperature: value,
              })
            }
          />
        </Section>
      </Stack.Item>
      <Stack.Item ml={1} grow>
        <Section fill title="Fluid">
          {!!lockedFluidTemp && <LockedSection />}
          <Stack direction="column" mb={1}>
            {fluidTypes.map((f) => (
              <Stack.Item className="candystripe" key={f}>
                <Button
                  textAlign="center"
                  fluid
                  variant="transparent"
                  selected={fluidType === f}
                  onClick={() => act('fluid', { fluid: f })}
                >
                  {f}
                </Button>
              </Stack.Item>
            ))}
          </Stack>
        </Section>
      </Stack.Item>
      <Stack.Item ml={1} grow>
        <Section fill title="Settings">
          <Box mt={2}>
            <LabeledList>
              <LabeledList.Item label="Aquarium Mode">
                <Dropdown
                  width="80%"
                  selected={currentMode}
                  options={aquariumModes}
                  onSelected={(value) =>
                    act('change_mode', { new_mode: value })
                  }
                />
                <Tooltip content={currentTooltip}>
                  <Icon
                    name="question-circle"
                    color="blue"
                    size={1.5}
                    m={0.5}
                  />
                </Tooltip>
              </LabeledList.Item>
              <LabeledList.Item label="Feeding Interval">
                <NumberInput
                  width="15px"
                  value={feedingInterval}
                  minValue={1}
                  maxValue={7}
                  step={1}
                  unit="minutes"
                  onChange={(value) =>
                    act('feeding_interval', {
                      feeding_interval: value,
                    })
                  }
                />
              </LabeledList.Item>
            </LabeledList>
          </Box>
        </Section>
      </Stack.Item>
    </Stack>
  );
};
function dissectName(input: string): string {
  return input.split(' ')[0].slice(0, 18);
}

const LockedSection = () => {
  return (
    <Dimmer>
      <Stack align="baseline" vertical>
        <Stack ml={-2}>
          <Icon color="red" name="lock" size={3} />
        </Stack>
        <Stack.Item fontSize="20px">LOCKED</Stack.Item>
      </Stack>
    </Dimmer>
  );
};
