import { Box, Button, Stack } from 'tgui-modern/components';

export const CircuitInfo = (props) => {
  const { name, desc, notices, ...rest } = props;
  return (
    <Box {...rest}>
      <Stack fill vertical justify="space-around">
        <Stack.Item maxWidth="200px">{desc}</Stack.Item>
        <Stack.Item>
          <Stack vertical>
            {notices.map((val, index) => (
              <Stack.Item key={index}>
                <Button color={val.color} startIcon={val.icon} fluid>
                  {val.content}
                </Button>
              </Stack.Item>
            ))}
          </Stack>
        </Stack.Item>
      </Stack>
    </Box>
  );
};
