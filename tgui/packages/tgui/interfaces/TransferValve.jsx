import { Box, Button, LabeledList, Section } from 'tgui-modern/components';

import { useBackend } from '../backend';
import { Window } from '../layouts';

export const TransferValve = (props) => {
  const { act, data } = useBackend();
  const { tank_one, tank_two, attached_device, valve } = data;
  return (
    <Window width={310} height={300}>
      <Window.Content>
        <Section>
          <LabeledList>
            <LabeledList.Item label="Valve Status">
              <Button
                startIcon={valve ? 'unlock' : 'lock'}
                disabled={!tank_one || !tank_two}
                onClick={() => act('toggle')}
              >
                {valve ? 'Open' : 'Closed'}
              </Button>
            </LabeledList.Item>
          </LabeledList>
        </Section>
        <Section
          title="Valve Attachment"
          buttons={
            <Button
              startIcon="cog"
              disabled={!attached_device}
              onClick={() => act('device')}
            >
              Configure
            </Button>
          }
        >
          <LabeledList>
            <LabeledList.Item label="Attachment">
              {attached_device ? (
                <Button
                  startIcon="eject"
                  disabled={!attached_device}
                  onClick={() => act('remove_device')}
                >
                  {attached_device}
                </Button>
              ) : (
                <Box color="average">No Assembly</Box>
              )}
            </LabeledList.Item>
          </LabeledList>
        </Section>
        <Section title="Attachment One">
          <LabeledList>
            <LabeledList.Item label="Attachment">
              {tank_one ? (
                <Button
                  startIcon="eject"
                  disabled={!tank_one}
                  onClick={() => act('tankone')}
                >
                  {tank_one}
                </Button>
              ) : (
                <Box color="average">No Tank</Box>
              )}
            </LabeledList.Item>
          </LabeledList>
        </Section>
        <Section title="Attachment Two">
          <LabeledList>
            <LabeledList.Item label="Attachment">
              {tank_two ? (
                <Button
                  startIcon="eject"
                  disabled={!tank_two}
                  onClick={() => act('tanktwo')}
                >
                  {tank_two}
                </Button>
              ) : (
                <Box color="average">No Tank</Box>
              )}
            </LabeledList.Item>
          </LabeledList>
        </Section>
      </Window.Content>
    </Window>
  );
};
