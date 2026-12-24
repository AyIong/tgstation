import {
  Box,
  Button,
  Divider,
  Input,
  NoticeBox,
  Section,
  Stack,
} from 'tgui-modern/components';

import { useBackend } from '../backend';
import { Window } from '../layouts';

export const MechpadControl = (props) => {
  const { topLevel } = props;
  const { act, data } = useBackend();
  const { pad_name, connected_mechpad, pad_active, mechonly } = data;
  return (
    <Section
      title={
        <Input
          value={pad_name}
          width="200px"
          onBlur={(value) =>
            act('rename', {
              name: value,
            })
          }
        />
      }
      level={topLevel ? 1 : 2}
      buttons={
        <Button startIcon="times" color="bad" onClick={() => act('remove')}>
          Remove
        </Button>
      }
    >
      {(!connected_mechpad && (
        <Box color="bad" textAlign="center">
          No Launch Pad Connected.
        </Box>
      )) || (
        <Button
          fluid
          startIcon="upload"
          disabled={!pad_active}
          color={mechonly ? 'primary' : 'good'}
          textAlign="center"
          onClick={() => act('launch')}
        >
          {mechonly ? 'Launch (Mech Only)' : 'Launch'}
        </Button>
      )}
    </Section>
  );
};

export const MechpadConsole = (props) => {
  const { act, data } = useBackend();
  const { mechpads = [], selected_id } = data;
  return (
    <Window width={475} height={130}>
      <Window.Content>
        {(mechpads.length === 0 && (
          <NoticeBox>No Pads Connected</NoticeBox>
        )) || (
          <Section>
            <Stack minHeight="70px">
              <Stack.Item width="140px" minHeight="70px">
                {mechpads.map((mechpad) => (
                  <Button
                    fluid
                    key={mechpad.name}
                    selected={selected_id === mechpad.id}
                    variant="transparent"
                    onClick={() =>
                      act('select_pad', {
                        id: mechpad.id,
                      })
                    }
                  >
                    {mechpad.name}
                  </Button>
                ))}
              </Stack.Item>
              <Stack.Item minHeight="100%">
                <Divider vertical />
              </Stack.Item>
              <Stack.Item grow={1} basis={0} minHeight="100%">
                {(selected_id && <MechpadControl />) || (
                  <Box>Please select a pad</Box>
                )}
              </Stack.Item>
            </Stack>
          </Section>
        )}
      </Window.Content>
    </Window>
  );
};
