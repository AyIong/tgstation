import { useState } from 'react';
import { Button, Stack, Modal, TextArea } from 'tgui-modern/components';

import { useBackend } from '../../backend';
import type { CommsConsoleData } from './types';

type Props = {
  buttonText: string;
  icon: string;
  label: string;
  minLength?: number;
  notice?: string;
  onBack: () => void;
  onSubmit: (message: string) => void;
};

export function MessageModal(props: Props) {
  const { data } = useBackend<CommsConsoleData>();
  const { maxMessageLength } = data;
  const { label, minLength, onBack, onSubmit, notice, buttonText, icon } =
    props;

  const [input, setInput] = useState('');

  const longEnough = minLength === undefined || input.length >= minLength;

  return (
    <Modal.Inline>
      <Stack direction="column">
        <Stack.Item fontSize="16px" maxWidth="90vw" mb={1}>
          {label}:
        </Stack.Item>

        <Stack.Item mr={2} mb={1}>
          <TextArea
            fluid
            height="20vh"
            maxLength={maxMessageLength}
            onChange={setInput}
            placeholder={label}
            value={input}
            width="80vw"
          />
        </Stack.Item>

        <Stack.Item>
          <Button
            startIcon={icon}
            color="good"
            disabled={!longEnough}
            tooltip={!longEnough ? 'You need a longer reason.' : ''}
            tooltipPosition="right"
            onClick={() => {
              if (longEnough) {
                setInput('');
                onSubmit(input);
              }
            }}
          >
            {buttonText}
          </Button>

          <Button startIcon="times" color="bad" onClick={onBack}>
            Cancel
          </Button>
        </Stack.Item>

        {!!notice && <Stack.Item maxWidth="90vw">{notice}</Stack.Item>}
      </Stack>
    </Modal.Inline>
  );
}
