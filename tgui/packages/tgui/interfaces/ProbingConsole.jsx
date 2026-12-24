import {
  Button,
  LabeledList,
  NoticeBox,
  Section,
} from 'tgui-modern/components';

import { useBackend } from '../backend';
import { Window } from '../layouts';

export const ProbingConsole = (props) => {
  const { act, data } = useBackend();
  const { open, feedback, occupant, occupant_name, occupant_status } = data;
  return (
    <Window width={330} height={207} theme="abductor">
      <Window.Content>
        <Section>
          <LabeledList>
            <LabeledList.Item label="Machine Report">
              {feedback}
            </LabeledList.Item>
          </LabeledList>
        </Section>
        <Section
          title="Scanner"
          buttons={
            <Button
              startIcon={open ? 'sign-out-alt' : 'sign-in-alt'}
              onClick={() => act('door')}
            >
              {open ? 'Close' : 'Open'}
            </Button>
          }
        >
          {(occupant && (
            <LabeledList>
              <LabeledList.Item label="Name">{occupant_name}</LabeledList.Item>
              <LabeledList.Item
                label="Status"
                color={
                  occupant_status === 3
                    ? 'bad'
                    : occupant_status === 2
                      ? 'average'
                      : 'good'
                }
              >
                {occupant_status === 3
                  ? 'Deceased'
                  : occupant_status === 2
                    ? 'Unconscious'
                    : 'Conscious'}
              </LabeledList.Item>
              <LabeledList.Item label="Experiments">
                <Button
                  startIcon="thermometer"
                  onClick={() =>
                    act('experiment', {
                      experiment_type: 1,
                    })
                  }
                >
                  Probe
                </Button>
                <Button
                  startIcon="brain"
                  onClick={() =>
                    act('experiment', {
                      experiment_type: 2,
                    })
                  }
                >
                  Dissect
                </Button>
                <Button
                  startIcon="search"
                  onClick={() =>
                    act('experiment', {
                      experiment_type: 3,
                    })
                  }
                >
                  Analyze
                </Button>
              </LabeledList.Item>
            </LabeledList>
          )) || <NoticeBox>No Subject</NoticeBox>}
        </Section>
      </Window.Content>
    </Window>
  );
};
