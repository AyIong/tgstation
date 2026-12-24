import { Blink, Dimmer, Icon, Stack } from 'tgui-modern/components';

export function NoConnectionModal() {
  return (
    <Dimmer>
      <Stack direction="column" textAlign="center" width="300px">
        <Stack.Item>
          <Icon color="red" name="wifi" size={10} />

          <Blink>
            <div
              style={{
                background: '#db2828',
                bottom: '60%',
                left: '25%',
                height: '10px',
                position: 'relative',
                transform: 'rotate(45deg)',
                width: '150px',
              }}
            />
          </Blink>
        </Stack.Item>

        <Stack.Item fontSize="16px">
          A connection to the station cannot be established.
        </Stack.Item>
      </Stack>
    </Dimmer>
  );
}
