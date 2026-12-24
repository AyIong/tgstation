import { Button, NoticeBox, Section, Stack } from 'tgui-modern/components';

import { useBackend } from '../backend';
import { Window } from '../layouts';

export const GhostPoolProtection = (props) => {
  const { act, data } = useBackend();
  const {
    events_or_midrounds,
    spawners,
    station_sentience,
    silicons,
    minigames,
  } = data;
  return (
    <Window
      title="Ghost Pool Protection"
      width={400}
      height={270}
      theme="admin"
    >
      <Window.Content>
        <Stack grow={1} height="100%">
          <Section
            title="Options"
            buttons={
              <>
                <Button
                  color="good"
                  startIcon="plus-circle"
                  onClick={() => act('all_roles')}
                >
                  Enable Everything
                </Button>
                <Button
                  color="bad"
                  startIcon="minus-circle"
                  onClick={() => act('no_roles')}
                >
                  Disable Everything
                </Button>
              </>
            }
          >
            <NoticeBox danger>
              For people creating a sneaky event: If you toggle Station Created
              Sentience, people may catch on that admins have disabled roles for
              your event...
            </NoticeBox>
            <Stack.Item>
              <Button
                fluid
                textAlign="center"
                color={events_or_midrounds ? 'good' : 'bad'}
                startIcon="meteor"
                onClick={() => act('toggle_events_or_midrounds')}
              >
                Events and Midround Rulesets
              </Button>
            </Stack.Item>
            <Stack.Item>
              <Button
                fluid
                textAlign="center"
                color={spawners ? 'good' : 'bad'}
                startIcon="pastafarianism"
                onClick={() => act('toggle_spawners')}
              >
                Ghost Role Spawners
              </Button>
            </Stack.Item>
            <Stack.Item>
              <Button
                fluid
                textAlign="center"
                color={station_sentience ? 'good' : 'bad'}
                startIcon="user-astronaut"
                onClick={() => act('toggle_station_sentience')}
              >
                Station Created Sentience
              </Button>
            </Stack.Item>
            <Stack.Item>
              <Button
                fluid
                textAlign="center"
                color={silicons ? 'good' : 'bad'}
                startIcon="robot"
                onClick={() => act('toggle_silicons')}
              >
                Silicons
              </Button>
            </Stack.Item>
            <Stack.Item>
              <Button
                fluid
                textAlign="center"
                color={minigames ? 'good' : 'bad'}
                startIcon="gamepad"
                onClick={() => act('toggle_minigames')}
              >
                Minigames
              </Button>
            </Stack.Item>
            <Stack.Item>
              <Button
                fluid
                textAlign="center"
                color="orange"
                startIcon="check"
                onClick={() => act('apply_settings')}
              >
                Apply Changes
              </Button>
            </Stack.Item>
          </Section>
        </Stack>
      </Window.Content>
    </Window>
  );
};
