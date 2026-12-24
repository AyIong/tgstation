import {
  Button,
  LabeledList,
  NumberInput,
  Section,
} from 'tgui-modern/components';

import { useBackend } from '../backend';
import { Window } from '../layouts';

export const GulagTeleporterConsole = (props) => {
  const { act, data } = useBackend();
  const {
    teleporter,
    teleporter_lock,
    teleporter_state_open,
    teleporter_location,
    beacon,
    beacon_location,
    id,
    id_name,
    can_teleport,
    goal = 0,
    prisoner = {},
  } = data;
  return (
    <Window width={350} height={295}>
      <Window.Content>
        <Section
          title="Teleporter Console"
          buttons={
            <>
              <Button
                disabled={teleporter_lock}
                selected={teleporter_state_open}
                onClick={() => act('toggle_open')}
              >
                {teleporter_state_open ? 'Open' : 'Closed'}
              </Button>
              <Button
                startIcon={teleporter_lock ? 'lock' : 'unlock'}
                selected={teleporter_lock}
                disabled={teleporter_state_open}
                onClick={() => act('teleporter_lock')}
              >
                {teleporter_lock ? 'Locked' : 'Unlocked'}
              </Button>
            </>
          }
        >
          <LabeledList>
            <LabeledList.Item
              label="Teleporter Unit"
              color={teleporter ? 'good' : 'bad'}
              buttons={
                !teleporter && (
                  <Button onClick={() => act('scan_teleporter')}>
                    Reconnect
                  </Button>
                )
              }
            >
              {teleporter ? teleporter_location : 'Not Connected'}
            </LabeledList.Item>
            <LabeledList.Item
              label="Receiver Beacon"
              color={beacon ? 'good' : 'bad'}
              buttons={
                !beacon && (
                  <Button onClick={() => act('scan_beacon')}>Reconnect</Button>
                )
              }
            >
              {beacon ? beacon_location : 'Not Connected'}
            </LabeledList.Item>
          </LabeledList>
        </Section>
        <Section title="Prisoner Details">
          <LabeledList>
            <LabeledList.Item label="Prisoner ID">
              <Button fluid onClick={() => act('handle_id')}>
                {id ? id_name : 'No ID'}
              </Button>
            </LabeledList.Item>
            <LabeledList.Item label="Point Goal">
              <NumberInput
                value={goal}
                step={1}
                width="48px"
                minValue={1}
                onChange={(value) => act('set_goal', { value })}
              />
            </LabeledList.Item>
            <LabeledList.Item label="Occupant">
              {prisoner.name || 'No Occupant'}
            </LabeledList.Item>
            <LabeledList.Item label="Criminal Status">
              {prisoner.crimstat || 'No Status'}
            </LabeledList.Item>
          </LabeledList>
        </Section>
        <Button
          fluid
          disabled={!can_teleport}
          textAlign="center"
          color="bad"
          onClick={() => act('teleport')}
        >
          Process Prisoner
        </Button>
      </Window.Content>
    </Window>
  );
};
