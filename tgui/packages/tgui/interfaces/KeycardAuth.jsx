import { Box, Button, Section } from 'tgui-modern/components';

import { useBackend } from '../backend';
import { Window } from '../layouts';

export const KeycardAuth = (props) => {
  const { act, data } = useBackend();
  return (
    <Window width={375} height={145}>
      <Window.Content>
        <Section>
          <Box>
            {data.waiting === 1 && (
              <span>Waiting for another device to confirm your request...</span>
            )}
          </Box>
          <Box>
            {data.waiting === 0 && (
              <>
                {!!data.auth_required && (
                  <Button
                    startIcon="check-square"
                    color="red"
                    textAlign="center"
                    lineHeight="60px"
                    fluid
                    onClick={() => act('auth_swipe')}
                  >
                    Authorize
                  </Button>
                )}
                {data.auth_required === 0 && (
                  <>
                    <Button
                      startIcon="exclamation-triangle"
                      fluid
                      onClick={() => {
                        return act('red_alert');
                      }}
                    >
                      Red Alert
                    </Button>
                    <Button
                      startIcon="wrench"
                      fluid
                      onClick={() => act('emergency_maint')}
                    >
                      Emergency Maintenance Access
                    </Button>
                    <Button
                      startIcon="meteor"
                      fluid
                      onClick={() => act('bsa_unlock')}
                    >
                      Bluespace Artillery Unlock
                    </Button>
                    <Button
                      startIcon="key"
                      fluid
                      onClick={() => act('give_janitor_access')}
                    >
                      Grant Janitor Access
                    </Button>
                  </>
                )}
              </>
            )}
          </Box>
        </Section>
      </Window.Content>
    </Window>
  );
};
