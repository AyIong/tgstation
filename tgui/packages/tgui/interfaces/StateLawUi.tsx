import { BlockQuote, Button, Section, Stack } from 'tgui-modern/components';
import type { BooleanLike } from 'tgui-modern/react';

import { useBackend } from '../backend';
import { Window } from '../layouts';

enum LawType {
  HACKED = 'hacked',
  CORE = 'core',
  SUPPLIED = 'supplied',
}

const lawTypeColors = {
  [LawType.HACKED]: 'red',
  [LawType.CORE]: 'blue',
  [LawType.SUPPLIED]: 'green',
};

type Law = {
  text: string;
  number: number | string;
  type: LawType;
};

type Data = {
  locked: BooleanLike;
  stated_laws: string[];
  all_laws: Law[];
};

export const StateLawUi = () => {
  const { data, act } = useBackend<Data>();
  const { locked, stated_laws, all_laws } = data;

  // TODO(tgui-modern): Button.Checkbox: icon* props without `icon` could not be migrated automatically.
  return (
    <Window
      title="State Laws"
      width={400}
      height={Math.max(1, all_laws.length) * 55 + 150}
    >
      <Window.Content
        style={{
          backgroundImage: 'none',
        }}
      >
        <Section
          title="Which laws do you want to include when stating them for the crew?"
          scrollable
        >
          <Stack vertical>
            {all_laws.length === 0 ? (
              <Stack.Item>
                <BlockQuote>No laws available!</BlockQuote>
              </Stack.Item>
            ) : (
              all_laws.map((law, index) => (
                <Stack.Item key={index} className="candystripe">
                  <Stack align="center" p={0.5}>
                    <Stack.Item mr={0.5}>
                      <Button.Checkbox
                        iconSize={2}
                        checked={stated_laws.includes(law.text)}
                        onClick={() => act('toggle_stated', { law: law.text })}
                      />
                    </Stack.Item>
                    <Stack.Item grow={1}>
                      <BlockQuote
                        textColor={lawTypeColors[law.type] || 'green'}
                      >
                        {law.number}. {law.text}
                      </BlockQuote>
                    </Stack.Item>
                  </Stack>
                </Stack.Item>
              ))
            )}
          </Stack>
        </Section>
        <Section>
          <Button.Confirm
            width="100%"
            textAlign="center"
            fontSize="20px"
            color="blue"
            disabled={locked}
            onClick={() => act('state_laws')}
            italic={!!locked}
          >
            {locked ? 'On Cooldown' : 'State Laws'}
          </Button.Confirm>
        </Section>
      </Window.Content>
    </Window>
  );
};
