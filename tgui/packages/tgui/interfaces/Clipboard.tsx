import {
  Box,
  Button,
  Divider,
  LabeledList,
  Section,
  Stack,
} from 'tgui-modern/components';
import type { BooleanLike } from 'tgui-modern/react';

import { useBackend } from '../backend';
import { Window } from '../layouts';

type Data = {
  pen: string;
  integrated_pen: BooleanLike;
  top_paper: string;
  top_paper_ref: string;
  paper: string[];
  paper_ref: string[];
};

export const Clipboard = (props) => {
  const { act, data } = useBackend<Data>();
  const { pen, integrated_pen, top_paper, top_paper_ref, paper, paper_ref } =
    data;
  return (
    <Window title="Clipboard" width={400} height={500}>
      <Window.Content backgroundColor="#704D25" scrollable>
        <Section>
          {pen ? (
            <LabeledList>
              <LabeledList.Item
                label="Pen"
                buttons={
                  <Button startIcon="eject" onClick={() => act('remove_pen')} />
                }
              >
                {pen}
              </LabeledList.Item>
            </LabeledList>
          ) : integrated_pen ? (
            <Box color="white" align="center">
              There is a pen integrated into the clipboard&apos;s clip.
            </Box>
          ) : (
            <Box color="white" align="center">
              No pen attached!
            </Box>
          )}
        </Section>
        <Divider />
        {top_paper ? (
          <Stack
            color="black"
            backgroundColor="white"
            style={{ padding: '2px 2px 0 2px' }}
          >
            <Stack.Item align="center" grow={1}>
              <Box align="center">{top_paper}</Box>
            </Stack.Item>
            <Stack.Item>
              <Button
                startIcon={pen ? 'pen' : 'eye'}
                onClick={() => act('edit_paper', { ref: top_paper_ref })}
              />
              <Button
                startIcon="tag"
                onClick={() => act('rename_paper', { ref: top_paper_ref })}
              />
              <Button
                startIcon="eject"
                onClick={() => act('remove_paper', { ref: top_paper_ref })}
              />
            </Stack.Item>
          </Stack>
        ) : (
          <Section>
            <Box color="white" align="center">
              The clipboard is empty!
            </Box>
          </Section>
        )}
        {paper.length > 0 && <Divider />}
        {paper.map((paper_item, index) => (
          <Stack
            key={paper_ref[index]}
            color="black"
            backgroundColor="white"
            style={{ padding: '2px 2px 0 2px' }}
            mb={0.5}
          >
            <Stack.Item>
              <Button
                startIcon={{
                  name: 'chevron-up',
                  color: 'black',
                }}
                variant="transparent"
                onClick={() => act('move_top_paper', { ref: paper_ref[index] })}
              />
            </Stack.Item>
            <Stack.Item align="center" grow={1}>
              <Box align="center">{paper_item}</Box>
            </Stack.Item>
            <Stack.Item>
              <Button
                startIcon={pen ? 'pen' : 'eye'}
                onClick={() => act('edit_paper', { ref: paper_ref[index] })}
              />
              <Button
                startIcon="tag"
                onClick={() => act('rename_paper', { ref: paper_ref[index] })}
              />
              <Button
                startIcon="eject"
                onClick={() => act('remove_paper', { ref: paper_ref[index] })}
              />
            </Stack.Item>
          </Stack>
        ))}
      </Window.Content>
    </Window>
  );
};
