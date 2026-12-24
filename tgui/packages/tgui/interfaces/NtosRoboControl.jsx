import {
  Box,
  Button,
  LabeledList,
  ProgressBar,
  Section,
  Stack,
  Tabs,
} from 'tgui-modern/components';

import { useBackend, useSharedState } from '../backend';
import { NtosWindow } from '../layouts';

const getMuleByRef = (mules, ref) => {
  return mules?.find((mule) => mule.mule_ref === ref);
};

export const NtosRoboControl = (props) => {
  const { act, data } = useBackend();
  const [tab_main, setTab_main] = useSharedState('tab_main', 1);
  const { bots, drones, id_owner, droneaccess, dronepingtypes } = data;

  return (
    <NtosWindow width={550} height={550}>
      <NtosWindow.Content scrollable>
        <Section title="Robot Control Console">
          <LabeledList>
            <LabeledList.Item label="ID Card">{id_owner}</LabeledList.Item>
            <LabeledList.Item label="Bots In Range">
              {data.botcount}
            </LabeledList.Item>
          </LabeledList>
        </Section>
        <Stack.Item>
          <Tabs>
            <Tabs.Tab
              icon={{
                name: 'robot',
              }}
              lineHeight="23px"
              selected={tab_main === 1}
              onClick={() => setTab_main(1)}
            >
              Bots
            </Tabs.Tab>
            <Tabs.Tab
              icon={{
                name: 'hammer',
              }}
              lineHeight="23px"
              selected={tab_main === 2}
              onClick={() => setTab_main(2)}
            >
              Drones
            </Tabs.Tab>
          </Tabs>
        </Stack.Item>
        {tab_main === 1 && (
          <Stack.Item>
            <Section>
              <LabeledList>
                <LabeledList.Item label="Bots in range">
                  {data.botcount}
                </LabeledList.Item>
              </LabeledList>
            </Section>
            {bots?.map((robot) => (
              <RobotInfo key={robot.bot_ref} robot={robot} />
            ))}
          </Stack.Item>
        )}
        {tab_main === 2 && (
          <Stack.Item grow>
            <Section>
              <Button
                startIcon="address-card"
                tooltip="Grant/Remove Drone access to interact with machines and wires that would otherwise be deemed dangerous."
                color={droneaccess ? 'good' : 'bad'}
                onClick={() => act('changedroneaccess')}
              >
                {droneaccess ? 'Grant Drone Access' : 'Revoke Drone Access'}
              </Button>
              <Box my={1}>Drone Pings</Box>
              {dronepingtypes.map((ping_type) => (
                <Button
                  key={ping_type}
                  startIcon="bullhorn"
                  tooltip="Issue a drone ping."
                  onClick={() => act('ping_drones', { ping_type })}
                >
                  {ping_type}
                </Button>
              ))}
            </Section>
            {drones?.map((drone) => (
              <DroneInfo key={drone.drone_ref} drone={drone} />
            ))}
          </Stack.Item>
        )}
      </NtosWindow.Content>
    </NtosWindow>
  );
};

export const RobotInfo = (props) => {
  const { robot } = props;
  const { act, data } = useBackend();
  const mules = data.mules || [];
  // Get a mule object
  const mule = !!robot.mule_check && getMuleByRef(mules, robot.bot_ref);
  // Color based on type of a robot
  const color =
    robot.mule_check === 1 ? 'rgba(110, 75, 14, 1)' : 'rgba(74, 59, 140, 1)';
  return (
    <Section
      title={robot.name}
      style={{
        border: `4px solid ${color}`,
      }}
      buttons={
        mule && (
          <>
            <Button
              startIcon="play"
              tooltip="Go to Destination."
              onClick={() =>
                act('go', {
                  robot: mule.mule_ref,
                })
              }
            />
            <Button
              startIcon="pause"
              tooltip="Stop Moving."
              onClick={() =>
                act('stop', {
                  robot: mule.mule_ref,
                })
              }
            />
            <Button
              startIcon="home"
              tooltip="Travel Home."
              onClick={() =>
                act('home', {
                  robot: mule.mule_ref,
                })
              }
              tooltipPosition="bottom"
              tooltipAlign="start"
            />
          </>
        )
      }
    >
      <Stack>
        <Stack.Item grow={1} basis={0}>
          <LabeledList>
            <LabeledList.Item label="Model">{robot.model}</LabeledList.Item>
            <LabeledList.Item label="Location">{robot.locat}</LabeledList.Item>
            <LabeledList.Item label="Status">{robot.mode}</LabeledList.Item>
            {mule && (
              <>
                <LabeledList.Item label="Bot ID">{mule.id}</LabeledList.Item>
                <LabeledList.Item label="Loaded Cargo">
                  {mule.load || 'N/A'}
                </LabeledList.Item>
                <LabeledList.Item label="Home">{mule.home}</LabeledList.Item>
                <LabeledList.Item label="Destination">
                  {mule.dest || 'N/A'}
                </LabeledList.Item>
                <LabeledList.Item label="Power">
                  <ProgressBar
                    value={mule.power}
                    minValue={0}
                    maxValue={100}
                    ranges={{
                      good: [60, Infinity],
                      average: [20, 60],
                      bad: [-Infinity, 20],
                    }}
                  />
                </LabeledList.Item>
              </>
            )}
          </LabeledList>
        </Stack.Item>
        <Stack.Item width="150px">
          {mule && (
            <>
              <Button
                fluid
                onClick={() =>
                  act('destination', {
                    robot: mule.mule_ref,
                  })
                }
              >
                Set Destination
              </Button>
              <Button
                fluid
                onClick={() =>
                  act('setid', {
                    robot: mule.mule_ref,
                  })
                }
              >
                Set ID
              </Button>
              <Button
                fluid
                onClick={() =>
                  act('sethome', {
                    robot: mule.mule_ref,
                  })
                }
              >
                Set Home
              </Button>
              <Button
                fluid
                onClick={() =>
                  act('unload', {
                    robot: mule.mule_ref,
                  })
                }
              >
                Unload Cargo
              </Button>
              <Button.Checkbox
                fluid
                checked={mule.autoReturn}
                onClick={() =>
                  act('autoret', {
                    robot: mule.mule_ref,
                  })
                }
              >
                Auto Return
              </Button.Checkbox>
              <Button.Checkbox
                fluid
                checked={mule.autoPickup}
                onClick={() =>
                  act('autopick', {
                    robot: mule.mule_ref,
                  })
                }
              >
                Auto Pickup
              </Button.Checkbox>
              <Button.Checkbox
                fluid
                checked={mule.reportDelivery}
                onClick={() =>
                  act('report', {
                    robot: mule.mule_ref,
                  })
                }
              >
                Delivery Report
              </Button.Checkbox>
            </>
          )}
          {!mule && (
            <>
              <Button
                fluid
                onClick={() =>
                  act('patroloff', {
                    robot: robot.bot_ref,
                  })
                }
              >
                Stop Patrol
              </Button>
              <Button
                fluid
                onClick={() =>
                  act('patrolon', {
                    robot: robot.bot_ref,
                  })
                }
              >
                Start Patrol
              </Button>
              <Button
                fluid
                onClick={() =>
                  act('summon', {
                    robot: robot.bot_ref,
                  })
                }
              >
                Summon
              </Button>
              <Button
                fluid
                onClick={() =>
                  act('ejectpai', {
                    robot: robot.bot_ref,
                  })
                }
              >
                Eject PAi
              </Button>
            </>
          )}
        </Stack.Item>
      </Stack>
    </Section>
  );
};

export const DroneInfo = (props) => {
  const { drone } = props;
  const { act, data } = useBackend();
  const color = 'rgba(74, 59, 140, 1)';

  return (
    <Section
      title={drone.name}
      style={{
        border: `4px solid ${color}`,
      }}
    >
      <Stack>
        <Stack.Item grow={1} basis={0}>
          <LabeledList>
            <LabeledList.Item label="Status">
              <Box color={drone.status ? 'bad' : 'good'}>
                {drone.status ? 'Not Responding' : 'Nominal'}
              </Box>
            </LabeledList.Item>
          </LabeledList>
        </Stack.Item>
      </Stack>
    </Section>
  );
};
