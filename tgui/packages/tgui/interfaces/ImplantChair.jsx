import { Button, Icon, LabeledList, Section } from 'tgui-modern/components';

import { useBackend } from '../backend';
import { Window } from '../layouts';

export const ImplantChair = (props) => {
  const { act, data } = useBackend();
  return (
    <Window width={375} height={280}>
      <Window.Content>
        <Section title="Occupant Information" textAlign="center">
          <LabeledList>
            <LabeledList.Item label="Name">
              {data.occupant.name || 'No Occupant'}
            </LabeledList.Item>
            {!!data.occupied && (
              <LabeledList.Item
                label="Status"
                color={
                  data.occupant.stat === 0
                    ? 'good'
                    : data.occupant.stat === 1
                      ? 'average'
                      : 'bad'
                }
              >
                {data.occupant.stat === 0
                  ? 'Conscious'
                  : data.occupant.stat === 1
                    ? 'Unconscious'
                    : 'Dead'}
              </LabeledList.Item>
            )}
          </LabeledList>
        </Section>
        <Section title="Operations" textAlign="center">
          <LabeledList>
            <LabeledList.Item label="Door">
              <Button
                startIcon={data.open ? 'unlock' : 'lock'}
                color={data.open ? 'primary' : 'red'}
                onClick={() => act('door')}
              >
                {data.open ? 'Open' : 'Closed'}
              </Button>
            </LabeledList.Item>
            <LabeledList.Item label="Implant Occupant">
              <Button startIcon="code-branch" onClick={() => act('implant')}>
                {data.ready ? data.special_name || 'Implant' : 'Recharging'}
              </Button>
              {data.ready === 0 && (
                <Icon name="cog" color="orange" animation="spin" />
              )}
            </LabeledList.Item>
            <LabeledList.Item label="Implants Remaining">
              {data.ready_implants}
              {data.replenishing === 1 && (
                <Icon name="sync" color="red" animation="spin" />
              )}
            </LabeledList.Item>
          </LabeledList>
        </Section>
      </Window.Content>
    </Window>
  );
};
