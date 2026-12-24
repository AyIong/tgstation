import { Button, Stack } from 'tgui-modern/components';

export const BasicInput = (props) => {
  const { children, name, setValue, defaultValue, value } = props;
  return (
    (value !== null && (
      <Stack onMouseDown={(e) => e.stopPropagation()}>
        <Stack.Item>
          <Button
            variant="transparent"
            startIcon="times"
            onClick={() => setValue(null, { set_null: true })}
          />
        </Stack.Item>
        <Stack.Item>{children}</Stack.Item>
      </Stack>
    )) || (
      <Button variant="transparent" onClick={() => setValue(defaultValue)}>
        {name}
      </Button>
    )
  );
};
