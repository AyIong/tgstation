import { Button, NoticeBox, Stack } from 'tgui-modern/components';

import { useBackend } from '../../backend';
import { RequestPriority, type RequestsData } from './types';

export const RequestsConsoleHeader = (props) => {
  const { act, data } = useBackend<RequestsData>();
  const { has_mail_send_error, new_message_priority } = data;
  return (
    <Stack.Item mb={1}>
      {!!has_mail_send_error && <ErrorNoticeBox />}
      {!!new_message_priority && <MessageNoticeBox />}
      <EmergencyBox />
    </Stack.Item>
  );
};

const EmergencyBox = (props) => {
  const { act, data } = useBackend<RequestsData>();
  const { emergency } = data;
  return (
    <>
      {!!emergency && (
        <NoticeBox danger>
          {emergency} called! RETA may open doors in area to them.
        </NoticeBox>
      )}
      {!emergency && (
        <Stack fill>
          <Stack.Item grow>
            <Button
              fluid
              color="red"
              startIcon="shield"
              onClick={() =>
                act('set_emergency', {
                  emergency: 'Security',
                })
              }
            >
              Call Security
            </Button>
          </Stack.Item>
          <Stack.Item grow>
            <Button
              fluid
              color="red"
              startIcon="screwdriver-wrench"
              onClick={() =>
                act('set_emergency', {
                  emergency: 'Engineering',
                })
              }
            >
              Call Engineering
            </Button>
          </Stack.Item>
          <Stack.Item grow>
            <Button
              fluid
              color="red"
              startIcon="suitcase-medical"
              onClick={() =>
                act('set_emergency', {
                  emergency: 'Medical',
                })
              }
            >
              Call Medical
            </Button>
          </Stack.Item>
        </Stack>
      )}
    </>
  );
};

const ErrorNoticeBox = (props) => {
  return (
    <NoticeBox danger>{'Error occured while sending a message!'}</NoticeBox>
  );
};

const MessageNoticeBox = (props) => {
  const { data } = useBackend<RequestsData>();
  const { new_message_priority } = data;
  return (
    <NoticeBox>
      {'You have new unread '}
      {new_message_priority === RequestPriority.HIGH && 'PRIORITY '}
      {new_message_priority === RequestPriority.EXTREME && 'EXTREME PRIORITY '}
      {'messages'}
    </NoticeBox>
  );
};
