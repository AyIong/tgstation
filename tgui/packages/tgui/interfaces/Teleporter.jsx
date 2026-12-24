import { Box, Button, LabeledList, Section } from 'tgui-modern/components';

import { useBackend } from '../backend';
import { Window } from '../layouts';

export const Teleporter = (props) => {
  const { act, data } = useBackend();
  const {
    calibrated,
    calibrating,
    power_station,
    regime_set,
    teleporter_hub,
    target,
  } = data;
  return (
    <Window width={360} height={130}>
      <Window.Content>
        <Section>
          {(!power_station && (
            <Box color="bad" textAlign="center">
              No power station linked.
            </Box>
          )) ||
            (!teleporter_hub && (
              <Box color="bad" textAlign="center">
                No hub linked.
              </Box>
            )) || (
              <LabeledList>
                <LabeledList.Item label="Regime">
                  <Button onClick={() => act('regimeset')}>{regime_set}</Button>
                </LabeledList.Item>
                <LabeledList.Item label="Target">
                  <Button startIcon="edit" onClick={() => act('settarget')}>
                    {target}
                  </Button>
                </LabeledList.Item>
                <LabeledList.Item
                  label="Calibration"
                  buttons={
                    <Button startIcon="tools" onClick={() => act('calibrate')}>
                      Calibrate
                    </Button>
                  }
                >
                  {(calibrating && <Box color="average">In Progress</Box>) ||
                    (calibrated && <Box color="good">Optimal</Box>) || (
                      <Box color="bad">Sub-Optimal</Box>
                    )}
                </LabeledList.Item>
              </LabeledList>
            )}
        </Section>
      </Window.Content>
    </Window>
  );
};
