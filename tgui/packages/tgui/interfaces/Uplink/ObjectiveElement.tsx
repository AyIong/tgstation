import { Box, Stack } from 'tgui-modern/components';

export type Objective = {
  id: number;
  name: string;
  description: string;
};

type ObjectiveElementProps = {
  name: string;
  description: string;
};

export const ObjectiveElement = (props: ObjectiveElementProps) => {
  const { name, description } = props;

  return (
    <Stack direction="column">
      <Stack.Item grow={false} basis="content">
        <Box className="UplinkObjective__Titlebar" width="100%" height="100%">
          <Stack>
            <Stack.Item grow={1}>{name} </Stack.Item>
          </Stack>
        </Box>
      </Stack.Item>
      <Stack.Item grow={false} basis="content">
        <Box className="UplinkObjective__Content" height="100%">
          <Box>{description}</Box>
        </Box>
      </Stack.Item>
    </Stack>
  );
};
