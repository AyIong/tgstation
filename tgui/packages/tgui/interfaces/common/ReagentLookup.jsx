import { Box, Button, Icon, LabeledList } from 'tgui-modern/components';

import { useBackend } from '../../backend';

export const ReagentLookup = (props) => {
  const { reagent } = props;
  const { act } = useBackend();
  if (!reagent) {
    return <Box>No reagent selected!</Box>;
  }

  return (
    <LabeledList>
      <LabeledList.Item label="Reagent">
        <Icon name="circle" mr={1} color={reagent.reagentCol} />
        {reagent.name}
        <Button
          ml={1}
          startIcon="wifi"
          color="teal"
          tooltip="Open the associated wikipage for this reagent."
          tooltipPosition="left"
          onClick={() => {
            Byond.command(`wiki Guide_to_chemistry#${reagent.name}`);
          }}
        />
      </LabeledList.Item>
      <LabeledList.Item label="Description">{reagent.desc}</LabeledList.Item>
      <LabeledList.Item label="pH">
        <Icon name="circle" mr={1} color={reagent.pHCol} />
        {reagent.pH}
      </LabeledList.Item>
      <LabeledList.Item label="Properties">
        <LabeledList>
          {!!reagent.OD && (
            <LabeledList.Item label="Overdose">{reagent.OD}u</LabeledList.Item>
          )}
          {reagent.addictions[0] && (
            <LabeledList.Item label="Addiction">
              {reagent.addictions.map((addiction) => (
                <Box key={addiction}>{addiction}</Box>
              ))}
            </LabeledList.Item>
          )}
          <LabeledList.Item label="Metabolization rate">
            {reagent.metaRate}u/s
          </LabeledList.Item>
        </LabeledList>
      </LabeledList.Item>
      <LabeledList.Item label="Impurities">
        <LabeledList>
          {reagent.impureReagent && (
            <LabeledList.Item label="Impure reagent">
              <Button
                startIcon="vial"
                tooltip="This reagent will partially convert into this when the purity is above the Inverse purity on consumption."
                tooltipPosition="left"
                onClick={() =>
                  act('reagent_click', {
                    id: reagent.impureId,
                  })
                }
              >
                {reagent.impureReagent}
              </Button>
            </LabeledList.Item>
          )}
          {reagent.inverseReagent && (
            <LabeledList.Item label="Inverse reagent">
              <Button
                startIcon="vial"
                tooltip="This reagent will convert into this when the purity is below the Inverse purity on consumption."
                tooltipPosition="left"
                onClick={() =>
                  act('reagent_click', {
                    id: reagent.inverseId,
                  })
                }
              >
                {reagent.inverseReagent}
              </Button>
            </LabeledList.Item>
          )}
          {reagent.failedReagent && (
            <LabeledList.Item label="Failed reagent">
              <Button
                startIcon="vial"
                tooltip="This reagent will turn into this if the purity of the reaction is below the minimum purity on completion."
                tooltipPosition="left"
                onClick={() =>
                  act('reagent_click', {
                    id: reagent.failedId,
                  })
                }
              >
                {reagent.failedReagent}
              </Button>
            </LabeledList.Item>
          )}
        </LabeledList>
        {reagent.isImpure && <Box>This reagent is created by impurity.</Box>}
        {reagent.deadProcess && <Box>This reagent works on the dead.</Box>}
        {!reagent.failedReagent &&
          !reagent.inverseReagent &&
          !reagent.impureReagent && (
            <Box>This reagent has no impure reagents.</Box>
          )}
      </LabeledList.Item>
      <LabeledList.Item>
        <Button
          startIcon="flask"
          mt={2}
          color="purple"
          onClick={() =>
            act('find_reagent_reaction', {
              id: reagent.id,
            })
          }
        >
          Find associated reaction
        </Button>
      </LabeledList.Item>
    </LabeledList>
  );
};
