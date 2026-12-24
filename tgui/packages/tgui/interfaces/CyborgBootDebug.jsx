import { Button, Input, LabeledList, Section } from 'tgui-modern/components';

import { useBackend } from '../backend';
import { Window } from '../layouts';

const TOOLTIP_NAME = `
  Enter a new name for this unit. Set to blank to reset to default,
  which means unit will be able to choose its own name.
`;

const TOOLTIP_LOCOMOTION = `
  If restricted, unit will be
  under lockdown until released.
`;

const TOOLTIP_PANEL = `
  If unlocked, unit's cover panel will be
  accessible even without proper authorization.
`;

const TOOLTIP_AISYNC = `
  If closed, this unit will
  not be paired with any AI.
`;

const TOOLTIP_AI = `
  Controls who will be the
  master AI of this unit.
`;

const TOOLTIP_LAWSYNC = `
  If closed, this unit will not synchronize
  its laws with its master AI.
`;

export const CyborgBootDebug = (props) => {
  const { act, data } = useBackend();
  const { designation, master, lawsync, aisync, locomotion, panel } = data;
  return (
    <Window width={master?.length > 26 ? 537 : 440} height={289}>
      <Window.Content>
        <Section title="Basic Settings">
          <LabeledList>
            <LabeledList.Item
              label="Designation"
              buttons={
                <Button
                  startIcon="info"
                  tooltip={TOOLTIP_NAME}
                  tooltipPosition="left"
                />
              }
            >
              <Input
                fluid
                value={designation || 'Default Cyborg'}
                onBlur={(value) =>
                  act('rename', {
                    new_name: value,
                  })
                }
              />
            </LabeledList.Item>
            <LabeledList.Item
              label="Servo Motor Functions"
              buttons={
                <Button
                  startIcon="info"
                  tooltip={TOOLTIP_LOCOMOTION}
                  tooltipPosition="left"
                />
              }
            >
              <Button
                startIcon={locomotion ? 'unlock' : 'lock'}
                color={locomotion ? 'good' : 'bad'}
                onClick={() => act('locomotion')}
              >
                {locomotion ? 'Free' : 'Restricted'}
              </Button>
            </LabeledList.Item>
            <LabeledList.Item
              label="Cover Panel"
              buttons={
                <Button
                  startIcon="info"
                  tooltip={TOOLTIP_PANEL}
                  tooltipPosition="left"
                />
              }
            >
              <Button
                startIcon={panel ? 'lock' : 'unlock'}
                onClick={() => act('panel')}
              >
                {panel ? 'Locked' : 'Unlocked'}
              </Button>
            </LabeledList.Item>
          </LabeledList>
        </Section>
        <Section title="AI Settings">
          <LabeledList>
            <LabeledList.Item
              label="AI Connection Port"
              buttons={
                <Button
                  startIcon="info"
                  tooltip={TOOLTIP_AISYNC}
                  tooltipPosition="left"
                />
              }
            >
              <Button
                startIcon={aisync ? 'unlock' : 'lock'}
                onClick={() => act('aisync')}
              >
                {aisync ? 'Open' : 'Closed'}
              </Button>
            </LabeledList.Item>
            <LabeledList.Item
              label="Master AI"
              buttons={
                <Button
                  startIcon="info"
                  tooltip={TOOLTIP_AI}
                  tooltipPosition="left"
                />
              }
            >
              <Button
                startIcon={!aisync ? 'times' : master ? 'edit' : 'sync'}
                color={master ? 'primary' : 'good'}
                disabled={!aisync}
                onClick={() => act('set_ai')}
              >
                {!aisync ? 'None' : master || 'Automatic'}
              </Button>
            </LabeledList.Item>
            <LabeledList.Item
              label="LawSync Port"
              buttons={
                <Button
                  startIcon="info"
                  tooltip={TOOLTIP_LAWSYNC}
                  tooltipPosition="top"
                  tooltipAlign="start"
                />
              }
            >
              <Button
                startIcon={!aisync ? 'lock' : lawsync ? 'unlock' : 'lock'}
                disabled={!aisync}
                onClick={() => act('lawsync')}
              >
                {!aisync ? 'Closed' : lawsync ? 'Open' : 'Closed'}
              </Button>
            </LabeledList.Item>
          </LabeledList>
        </Section>
      </Window.Content>
    </Window>
  );
};
