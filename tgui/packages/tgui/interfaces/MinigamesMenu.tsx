import { Button, Divider, Section, Stack } from 'tgui-modern/components';

import { useBackend } from '../backend';
import { Window } from '../layouts';

export const MinigamesMenu = (props) => {
  const { act } = useBackend();

  return (
    <Window title="Minigames Menu" width={530} height={320}>
      <Window.Content>
        <Section title="Select Minigame" textAlign="center" fill>
          <Stack>
            <Stack.Item grow>
              <Button
                fluid
                fontSize={3}
                textAlign="center"
                lineHeight="3"
                onClick={() => act('ctf')}
              >
                CTF
              </Button>
            </Stack.Item>
            <Stack.Item grow>
              <Button
                fluid
                fontSize={3}
                textAlign="center"
                lineHeight="3"
                onClick={() => act('mafia')}
              >
                Mafia
              </Button>
            </Stack.Item>
          </Stack>
          <Divider />
          <Stack>
            <Stack.Item grow>
              <Button
                fluid
                fontSize={3}
                textAlign="center"
                lineHeight="3"
                onClick={() => act('basketball')}
              >
                Basketball
              </Button>
            </Stack.Item>
            <Stack.Item grow>
              <Button
                fluid
                fontSize={3}
                textAlign="center"
                lineHeight="3"
                onClick={() => act('deathmatch')}
              >
                Deathmatch
              </Button>
            </Stack.Item>
          </Stack>
        </Section>
      </Window.Content>
    </Window>
  );
};
