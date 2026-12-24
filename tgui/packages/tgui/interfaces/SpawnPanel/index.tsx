import { useEffect, useState } from 'react';
import { Button, Modal, Section, Stack } from 'tgui-modern/components';
import { fetchRetry } from 'tgui-modern/http';

import { resolveAsset } from '../../assets';
import { useBackend } from '../../backend';
import { Window } from '../../layouts';
import { logger } from '../../logging';
import { CreateObject } from './CreateObject';
import { CreateObjectAdvancedSettings } from './CreateObjectAdvancedSettings';
import type { CreateObjectData } from './types';

export interface IconSettings {
  icon: string | null;
  iconState: string | null;
  iconSize: number;
  applyIcon?: boolean;
}

export function SpawnPanel() {
  const [data, setData] = useState<CreateObjectData | undefined>();
  const { act } = useBackend(); // BANDASTATION EDIT: More handy verb
  const [advancedSettings, setAdvancedSettings] = useState(false);
  const [iconSettings, setIconSettings] = useState<IconSettings>({
    icon: null,
    iconState: null,
    iconSize: 100,
    applyIcon: false,
  });

  useEffect(() => {
    fetchRetry(resolveAsset('spawnpanel_atom_data.json'))
      .then((response) => response.json())
      .then(setData)
      .catch((error) => {
        logger.log(
          'Failed to fetch spawnpanel_atom_data.json',
          JSON.stringify(error),
        );
      });
  }, []);

  const handleIconSettingsChange = (newSettings: Partial<IconSettings>) => {
    setIconSettings((current) => ({
      ...current,
      ...newSettings,
    }));
  };

  return (
    <Window
      height={550}
      title="Spawn Panel"
      width={500}
      theme="admin"
      // BANDASTATION EDIT START: More handy verb
      buttons={
        <Button
          fluid
          onClick={() => act('game-mode-panel')}
          startIcon="gamepad"
        >
          Game Mode Panel
        </Button>
        // BANDASTATION EDIT END: More handy verb
      }
    >
      <Window.Content>
        {advancedSettings && (
          <Modal.Inline
            style={{
              padding: '6px',
              width: '30em',
              marginTop: '-15em',
            }}
          >
            <Section
              title="Advanced settings"
              buttons={
                <Button
                  variant="transparent"
                  startIcon="close"
                  onClick={() => setAdvancedSettings(false)}
                />
              }
            >
              <CreateObjectAdvancedSettings
                iconSettings={iconSettings}
                onIconSettingsChange={handleIconSettingsChange}
              />
            </Section>
          </Modal.Inline>
        )}
        <Stack vertical fill>
          <Stack.Item grow>
            {data && (
              <CreateObject
                objList={data}
                setAdvancedSettings={setAdvancedSettings}
                iconSettings={iconSettings}
                onIconSettingsChange={handleIconSettingsChange}
              />
            )}
          </Stack.Item>
        </Stack>
      </Window.Content>
    </Window>
  );
}
