import {
  Button,
  Input,
  LabeledList,
  NumberInput,
  Section,
  Stack,
} from 'tgui-modern/components';

import { useBackend } from '../backend';
import { Window } from '../layouts';

export const SentienceFunBalloon = (props) => {
  const { act, data } = useBackend();
  const { group_name, range, antag } = data;
  return (
    <Window title={'Sentience Fun Balloon'} width={400} height={200}>
      <Window.Content>
        <Stack vertical>
          <Section title="Configure balloon effect:">
            <LabeledList>
              <LabeledList.Item label="Group name">
                <Input
                  fluid
                  value={group_name}
                  onBlur={(value) =>
                    act('group_name', {
                      updated_name: value,
                    })
                  }
                />
              </LabeledList.Item>
              <LabeledList.Item label="Effect range">
                <NumberInput
                  tickWhileDragging
                  width="84px"
                  value={range}
                  minValue={1}
                  maxValue={100}
                  step={1}
                  onChange={(value) =>
                    act('effect_range', {
                      updated_range: value,
                    })
                  }
                />
              </LabeledList.Item>
              <LabeledList.Item label="Make group into antagonists?">
                <Button.Checkbox
                  startIcon={data.antag ? 'user-secret' : 'times'}
                  selected={data.antag}
                  onClick={() => act('select_antag')}
                >
                  {data.antag ? 'Yes' : 'No'}
                </Button.Checkbox>
              </LabeledList.Item>
            </LabeledList>
          </Section>
          <Section>
            <Button.Confirm
              fluid
              startIcon="magic"
              color="good"
              textAlign="center"
              onClick={() => act('pop')}
            >
              Pop Balloon
            </Button.Confirm>
          </Section>
        </Stack>
      </Window.Content>
    </Window>
  );
};
