import {
  Box,
  Button,
  Icon,
  LabeledList,
  Modal,
  NoticeBox,
  Section,
  Stack,
} from 'tgui-modern/components';

import { useBackend } from '../backend';
import { Window } from '../layouts';

export const Holopad = (props) => {
  const { act, data } = useBackend();
  const { calling } = data;
  return (
    <Window width={440} height={245}>
      {!!calling && (
        <Modal.Inline fontSize="36px" fontFamily="monospace">
          <Stack align="center">
            <Stack.Item mr={2} mt={2}>
              <Icon name="phone-alt" rotation={25} />
            </Stack.Item>
            <Stack.Item mr={2}>{'Dialing...'}</Stack.Item>
          </Stack>
          <Box mt={2} textAlign="center" fontSize="24px">
            <Button
              lineHeight="40px"
              startIcon="times"
              color="bad"
              onClick={() => act('hang_up')}
            >
              Hang Up
            </Button>
          </Box>
        </Modal.Inline>
      )}
      <Window.Content scrollable>
        <HolopadContent />
      </Window.Content>
    </Window>
  );
};

const HolopadContent = (props) => {
  const { act, data } = useBackend();
  const {
    on_network,
    on_cooldown,
    allowed,
    disk,
    disk_record,
    replay_mode,
    loop_mode,
    record_mode,
    holo_calls = [],
  } = data;
  return (
    <>
      <Section
        title="Holopad"
        buttons={
          <Button
            startIcon="bell"
            disabled={!on_network || on_cooldown}
            onClick={() => act('AIrequest')}
          >
            {on_cooldown ? "AI's Presence Requested" : "Request AI's Presence"}
          </Button>
        }
      >
        <LabeledList>
          <LabeledList.Item label="Communicator">
            <Button
              startIcon="phone-alt"
              disabled={!on_network}
              onClick={() => act('holocall', { headcall: allowed })}
            >
              {allowed ? 'Connect To Holopad' : 'Call Holopad'}
            </Button>
          </LabeledList.Item>
          {holo_calls.map((call) => {
            return (
              <LabeledList.Item
                label={call.connected ? 'Current Call' : 'Incoming Call'}
                key={call.ref}
              >
                <Button
                  startIcon={call.connected ? 'phone-slash' : 'phone-alt'}
                  color={call.connected ? 'bad' : 'good'}
                  disabled={!on_network}
                  onClick={() =>
                    act(call.connected ? 'disconnectcall' : 'connectcall', {
                      holopad: call.ref,
                    })
                  }
                >
                  {call.connected
                    ? `Disconnect call from ${call.caller}`
                    : `Answer call from ${call.caller}`}
                </Button>
              </LabeledList.Item>
            );
          })}
          {holo_calls.filter((call) => !call.connected).length > 0 && (
            <LabeledList.Item key="reject">
              <Button
                startIcon="phone-slash"
                color="bad"
                onClick={() => act('rejectall')}
              >
                Reject incoming call(s)
              </Button>
            </LabeledList.Item>
          )}
        </LabeledList>
      </Section>
      <Section
        title="Holodisk"
        buttons={
          <Button
            startIcon="eject"
            disabled={!disk || replay_mode || record_mode}
            onClick={() => act('disk_eject')}
          >
            Eject
          </Button>
        }
      >
        {(!disk && <NoticeBox>No holodisk</NoticeBox>) || (
          <LabeledList>
            <LabeledList.Item label="Disk Player">
              <Button
                startIcon={replay_mode ? 'pause' : 'play'}
                selected={replay_mode}
                disabled={record_mode || !disk_record}
                onClick={() => act('replay_mode')}
              >
                {replay_mode ? 'Stop' : 'Replay'}
              </Button>
              <Button
                startIcon="sync"
                selected={loop_mode}
                disabled={record_mode || !disk_record}
                onClick={() => act('loop_mode')}
              >
                {loop_mode ? 'Looping' : 'Loop'}
              </Button>
              <Button
                startIcon="exchange-alt"
                disabled={!replay_mode}
                onClick={() => act('offset')}
              >
                Change Offset
              </Button>
            </LabeledList.Item>
            <LabeledList.Item label="Recorder">
              <Button
                startIcon={record_mode ? 'pause' : 'video'}
                selected={record_mode}
                disabled={(disk_record && !record_mode) || replay_mode}
                onClick={() => act('record_mode')}
              >
                {record_mode ? 'End Recording' : 'Record'}
              </Button>
              <Button
                startIcon="trash"
                color="bad"
                disabled={!disk_record || replay_mode || record_mode}
                onClick={() => act('record_clear')}
              >
                Clear Recording
              </Button>
            </LabeledList.Item>
          </LabeledList>
        )}
      </Section>
    </>
  );
};
