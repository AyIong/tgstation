import { Button, Section } from 'tgui-modern/components';

import { useBackend } from '../backend';
import { Window } from '../layouts';

export const InterviewManager = (props) => {
  const { act, data } = useBackend();
  const { open_interviews, closed_interviews } = data;

  const colorMap = (status) => {
    switch (status) {
      case 'interview_approved':
        return 'good';
      case 'interview_denied':
        return 'bad';
      case 'interview_pending':
        return 'average';
    }
  };

  return (
    <Window width={500} height={600} theme="admin">
      <Window.Content scrollable>
        <Section title="Active Interviews">
          {open_interviews.map(({ id, ckey, status, queued, disconnected }) => (
            <Button
              key={id}
              color={queued ? 'primary' : colorMap(status)}
              onClick={() => act('open', { id: id })}
            >
              {ckey + (disconnected ? ' (DC)' : '')}
            </Button>
          ))}
        </Section>
        <Section title="Closed Interviews">
          {closed_interviews.map(({ id, ckey, status, disconnected }) => (
            <Button
              key={id}
              color={colorMap(status)}
              onClick={() => act('open', { id: id })}
            >
              {ckey + (disconnected ? ' (DC)' : '')}
            </Button>
          ))}
        </Section>
      </Window.Content>
    </Window>
  );
};
