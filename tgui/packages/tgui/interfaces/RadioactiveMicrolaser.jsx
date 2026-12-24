import {
  Box,
  Button,
  LabeledList,
  NumberInput,
  Section,
} from 'tgui-modern/components';

import { useBackend } from '../backend';
import { Window } from '../layouts';

export const RadioactiveMicrolaser = (props) => {
  const { act, data } = useBackend();
  const {
    irradiate,
    stealth,
    scanmode,
    intensity,
    wavelength,
    on_cooldown,
    cooldown,
  } = data;
  return (
    <Window
      title="Radioactive Microlaser"
      width={320}
      height={335}
      theme="syndicate"
    >
      <Window.Content>
        <Section>
          <LabeledList>
            <LabeledList.Item label="Laser Status">
              <Box color={on_cooldown ? 'average' : 'good'}>
                {on_cooldown ? 'Recharging' : 'Ready'}
              </Box>
            </LabeledList.Item>
          </LabeledList>
        </Section>
        <Section title="Scanner Controls">
          <LabeledList>
            <LabeledList.Item label="Irradiation">
              <Button
                startIcon={irradiate ? 'power-off' : 'times'}
                selected={irradiate}
                onClick={() => act('irradiate')}
              >
                {irradiate ? 'On' : 'Off'}
              </Button>
            </LabeledList.Item>
            <LabeledList.Item label="Stealth Mode">
              <Button
                startIcon={stealth ? 'eye-slash' : 'eye'}
                disabled={!irradiate}
                selected={stealth}
                onClick={() => act('stealth')}
              >
                {stealth ? 'On' : 'Off'}
              </Button>
            </LabeledList.Item>
            <LabeledList.Item label="Scan Mode">
              <Button
                startIcon={scanmode ? 'mortar-pestle' : 'heartbeat'}
                disabled={irradiate && stealth}
                onClick={() => act('scanmode')}
              >
                {scanmode ? 'Scan Reagents' : 'Scan Health'}
              </Button>
            </LabeledList.Item>
          </LabeledList>
        </Section>
        <Section title="Laser Settings">
          <LabeledList>
            <LabeledList.Item label="Radiation Intensity">
              <Button
                startIcon="fast-backward"
                onClick={() => act('radintensity', { adjust: -5 })}
              />
              <Button
                startIcon="backward"
                onClick={() => act('radintensity', { adjust: -1 })}
              />{' '}
              <NumberInput
                value={Math.round(intensity)}
                width="40px"
                minValue={1}
                maxValue={20}
                step={1}
                onChange={(value) => {
                  return act('radintensity', {
                    target: value,
                  });
                }}
              />{' '}
              <Button
                startIcon="forward"
                onClick={() => act('radintensity', { adjust: 1 })}
              />
              <Button
                startIcon="fast-forward"
                onClick={() => act('radintensity', { adjust: 5 })}
              />
            </LabeledList.Item>
            <LabeledList.Item label="Radiation Wavelength">
              <Button
                startIcon="fast-backward"
                onClick={() => act('radwavelength', { adjust: -5 })}
              />
              <Button
                startIcon="backward"
                onClick={() => act('radwavelength', { adjust: -1 })}
              />{' '}
              <NumberInput
                value={Math.round(wavelength)}
                width="40px"
                minValue={0}
                maxValue={120}
                step={1}
                onChange={(value) => {
                  return act('radwavelength', {
                    target: value,
                  });
                }}
              />{' '}
              <Button
                startIcon="forward"
                onClick={() => act('radwavelength', { adjust: 1 })}
              />
              <Button
                startIcon="fast-forward"
                onClick={() => act('radwavelength', { adjust: 5 })}
              />
            </LabeledList.Item>
            <LabeledList.Item label="Laser Cooldown">
              <Box inline bold>
                {cooldown}
              </Box>
            </LabeledList.Item>
          </LabeledList>
        </Section>
      </Window.Content>
    </Window>
  );
};
