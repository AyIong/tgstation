import {
  Box,
  Button,
  LabeledList,
  ProgressBar,
  Section,
} from 'tgui-modern/components';

import { useBackend } from '../backend';
import { Window } from '../layouts';

export const BorgPanel = (props) => {
  const { act, data } = useBackend();
  const borg = data.borg || {};
  const cell = data.cell || {};
  const cellPercent = cell.charge / cell.maxcharge;
  const channels = data.channels || [];
  const modules = data.modules || [];
  const upgrades = data.upgrades || [];
  const ais = data.ais || [];
  const laws = data.laws || [];
  return (
    <Window title="Borg Panel" theme="admin" width={700} height={700}>
      <Window.Content scrollable>
        <Section
          title={borg.name}
          buttons={
            <Button startIcon="pencil-alt" onClick={() => act('rename')}>
              Rename
            </Button>
          }
        >
          <LabeledList>
            <LabeledList.Item label="Status">
              <Button
                startIcon={borg.emagged ? 'check-square-o' : 'square-o'}
                selected={borg.emagged}
                onClick={() => act('toggle_emagged')}
              >
                Emagged
              </Button>
              <Button
                startIcon={borg.lockdown ? 'check-square-o' : 'square-o'}
                selected={borg.lockdown}
                onClick={() => act('toggle_lockdown')}
              >
                Locked Down
              </Button>
              <Button
                startIcon={borg.scrambledcodes ? 'check-square-o' : 'square-o'}
                selected={borg.scrambledcodes}
                onClick={() => act('toggle_scrambledcodes')}
              >
                Scrambled Codes
              </Button>
            </LabeledList.Item>
            <LabeledList.Item label="Charge">
              {!cell.missing ? (
                <ProgressBar value={cellPercent}>
                  {`${cell.charge} / ${cell.maxcharge}`}
                </ProgressBar>
              ) : (
                <span className="color-bad">No cell installed</span>
              )}
              <br />
              <Button startIcon="pencil-alt" onClick={() => act('set_charge')}>
                Set
              </Button>
              <Button startIcon="eject" onClick={() => act('change_cell')}>
                Change
              </Button>
              <Button
                startIcon="trash"
                color="bad"
                onClick={() => act('remove_cell')}
              >
                Remove
              </Button>
            </LabeledList.Item>
            <LabeledList.Item label="Radio Channels">
              {channels.map((channel) => (
                <Button
                  key={channel.name}
                  startIcon={channel.installed ? 'check-square-o' : 'square-o'}
                  selected={channel.installed}
                  onClick={() =>
                    act('toggle_radio', {
                      channel: channel.name,
                    })
                  }
                >
                  {channel.name}
                </Button>
              ))}
            </LabeledList.Item>
            <LabeledList.Item label="Model">
              {modules.map((module) => (
                <Button
                  key={module.type}
                  startIcon={
                    borg.active_module === module.type
                      ? 'check-square-o'
                      : 'square-o'
                  }
                  selected={borg.active_module === module.type}
                  onClick={() =>
                    act('setmodule', {
                      module: module.type,
                    })
                  }
                >
                  {module.name}
                </Button>
              ))}
            </LabeledList.Item>
            <LabeledList.Item label="Upgrades">
              {upgrades.map((upgrade) => (
                <Button
                  key={upgrade.type}
                  startIcon={upgrade.installed ? 'check-square-o' : 'square-o'}
                  selected={upgrade.installed}
                  onClick={() =>
                    act('toggle_upgrade', {
                      upgrade: upgrade.type,
                    })
                  }
                >
                  {upgrade.name}
                </Button>
              ))}
            </LabeledList.Item>
            <LabeledList.Item label="Master AI">
              {ais.map((ai) => (
                <Button
                  key={ai.ref}
                  startIcon={ai.connected ? 'check-square-o' : 'square-o'}
                  selected={ai.connected}
                  onClick={() =>
                    act('slavetoai', {
                      slavetoai: ai.ref,
                    })
                  }
                >
                  {ai.name}
                </Button>
              ))}
            </LabeledList.Item>
          </LabeledList>
        </Section>
        <Section
          title="Laws"
          buttons={
            <Button
              startIcon={borg.lawupdate ? 'check-square-o' : 'square-o'}
              selected={borg.lawupdate}
              onClick={() => act('toggle_lawupdate')}
            >
              Lawsync
            </Button>
          }
        >
          {laws.map((law) => (
            <Box key={law}>{law}</Box>
          ))}
        </Section>
      </Window.Content>
    </Window>
  );
};
