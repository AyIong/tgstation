import {
  Button,
  LabeledControls,
  NumberInput,
  RoundGauge,
  Section,
} from 'tgui-modern/components';
import { formatSiUnit } from 'tgui-modern/format';
import { toFixed } from 'tgui-modern/math';

import { useBackend } from '../backend';
import { Window } from '../layouts';

const formatPressure = (value) => {
  if (value < 10000) {
    return `${toFixed(value)} kPa`;
  }
  return formatSiUnit(value * 1000, 1, 'Pa');
};

export const Tank = (props) => {
  const { act, data } = useBackend();
  const {
    defaultReleasePressure,
    minReleasePressure,
    maxReleasePressure,
    leakPressure,
    fragmentPressure,
    tankPressure,
    releasePressure,
    connected,
  } = data;
  return (
    <Window width={275} height={120}>
      <Window.Content>
        <Section>
          <LabeledControls>
            <LabeledControls.Item label="Pressure">
              <RoundGauge
                value={tankPressure}
                minValue={0}
                maxValue={fragmentPressure * 1.15}
                alertAfter={leakPressure}
                ranges={{
                  good: [0, leakPressure],
                  average: [leakPressure, fragmentPressure],
                  bad: [fragmentPressure, fragmentPressure * 1.15],
                }}
                format={formatPressure}
                size={2}
              />
            </LabeledControls.Item>
            <LabeledControls.Item label="Pressure Regulator">
              <Button
                startIcon="fast-backward"
                disabled={data.ReleasePressure === data.minReleasePressure}
                onClick={() =>
                  act('pressure', {
                    pressure: 'min',
                  })
                }
              />
              <NumberInput
                value={parseFloat(data.releasePressure)}
                width="65px"
                unit="kPa"
                step={1}
                minValue={data.minReleasePressure}
                maxValue={data.maxReleasePressure}
                onChange={(value) =>
                  act('pressure', {
                    pressure: value,
                  })
                }
              />
              <Button
                startIcon="fast-forward"
                disabled={data.ReleasePressure === data.maxReleasePressure}
                onClick={() =>
                  act('pressure', {
                    pressure: 'max',
                  })
                }
              />
              <Button
                startIcon="undo"
                disabled={data.ReleasePressure === data.defaultReleasePressure}
                onClick={() =>
                  act('pressure', {
                    pressure: 'reset',
                  })
                }
              />
            </LabeledControls.Item>
          </LabeledControls>
        </Section>
      </Window.Content>
    </Window>
  );
};
