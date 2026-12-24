import { Button, Section, Stack } from 'tgui-modern/components';

import { useBackend } from '../backend';
import { Window } from '../layouts';

export const OutfitManager = (props) => {
  const { act, data } = useBackend();
  const { outfits } = data;
  return (
    <Window title="Outfit Manager" width={300} height={300} theme="admin">
      <Window.Content>
        <Section
          fill
          scrollable
          title="Custom Outfit Manager"
          buttons={
            <>
              <Button
                startIcon="file-upload"
                tooltip="Load an outfit from a file"
                tooltipPosition="left"
                onClick={() => act('load')}
              />
              <Button
                startIcon="copy"
                aria-label="Copy a built-in outfit template"
                tooltip="Copy a built-in outfit template"
                tooltipPosition="left"
                onClick={() => act('copy')}
              />
              <Button
                startIcon="plus"
                tooltip="Create a new outfit"
                tooltipPosition="left"
                onClick={() => act('new')}
              />
            </>
          }
        >
          <Stack vertical>
            {outfits?.map((outfit) => (
              <Stack.Item key={outfit.ref}>
                <Stack>
                  <Stack.Item grow={1} minWidth={0}>
                    <Button
                      fluid
                      title={outfit.name.trim()}
                      onClick={() => act('edit', { outfit: outfit.ref })}
                    >
                      {outfit.name}
                    </Button>
                  </Stack.Item>
                  <Stack.Item ml={0.5} shrink={0}>
                    <Button
                      startIcon="copy"
                      role="button"
                      aria-label={`Copy ${outfit.name.trim()}`}
                      tooltip="Copy this outfit"
                      tooltipPosition="left"
                      onClick={() => act('duplicate', { outfit: outfit.ref })}
                    />
                  </Stack.Item>
                  <Stack.Item ml={0.5} shrink={0}>
                    <Button
                      startIcon="save"
                      tooltip="Save this outfit to a file"
                      tooltipPosition="left"
                      onClick={() => act('save', { outfit: outfit.ref })}
                    />
                  </Stack.Item>
                  <Stack.Item ml={0.5} shrink={0}>
                    <Button
                      color="bad"
                      startIcon="trash-alt"
                      tooltip="Delete this outfit"
                      tooltipPosition="left"
                      onClick={() => act('delete', { outfit: outfit.ref })}
                    />
                  </Stack.Item>
                </Stack>
              </Stack.Item>
            ))}
          </Stack>
        </Section>
      </Window.Content>
    </Window>
  );
};
