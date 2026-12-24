import {
  Box,
  Button,
  Input,
  LabeledControls,
  LabeledList,
  NoticeBox,
  NumberInput,
  Section,
  Stack,
  Table,
} from 'tgui-modern/components';

import { useBackend } from '../backend';
import { Window } from '../layouts';

export const Telecomms = (props) => {
  const { act, data } = useBackend();
  const {
    channels,
    type,
    minfreq,
    maxfreq,
    frequency,
    multitool,
    multibuff,
    toggled,
    id,
    network,
    prefab,
    changefrequency,
    currfrequency,
    broadcasting,
    receiving,
    frequencyinfos,
  } = data;
  const linked = data.linked || [];
  const frequencies = data.frequencies || [];
  return (
    <Window title={id} width={400} height={600}>
      <Window.Content scrollable>
        {!multitool && <NoticeBox>Use a multitool to make changes.</NoticeBox>}
        <Section title="Settings">
          <LabeledList>
            <LabeledList.Item
              label="Power"
              buttons={
                <Button
                  startIcon={toggled ? 'power-off' : 'times'}
                  color={toggled ? 'good' : 'bad'}
                  disabled={!multitool}
                  onClick={() => act('toggle')}
                >
                  {toggled ? 'On' : 'Off'}
                </Button>
              }
            />
            <LabeledList.Item
              label="Identification String"
              buttons={
                <Input
                  width={13}
                  value={id}
                  onBlur={(value) => act('id', { value })}
                />
              }
            />
            <LabeledList.Item
              label="Network"
              buttons={
                <Input
                  width={10}
                  value={network}
                  placeholder="tcommsat"
                  onBlur={(value) => act('network', { value })}
                />
              }
            />
            <LabeledList.Item
              label="Prefabrication"
              buttons={
                <Button
                  startIcon={prefab ? 'check' : 'times'}
                  color={prefab ? 'good' : 'bad'}
                  disabled={'True'}
                >
                  {prefab ? 'True' : 'False'}
                </Button>
              }
            />
          </LabeledList>
        </Section>
        {!!(toggled && multitool) && (
          <Box>
            {type === 'bus' && (
              <Section title="Bus">
                <Table>
                  <Table.Row>
                    <Table.Cell>Change Frequency:</Table.Cell>
                    <Table.Cell>
                      {channels.find(
                        (channel) => channel.freq === changefrequency,
                      ) && (
                        <Box
                          inline
                          color={
                            channels.find(
                              (channel) => channel.freq === changefrequency,
                            ).color
                          }
                          ml={2}
                        >
                          [
                          {
                            channels.find(
                              (channel) => channel.freq === changefrequency,
                            ).name
                          }
                          ]
                        </Box>
                      )}
                    </Table.Cell>
                    <NumberInput
                      animate
                      unit="kHz"
                      step={0.2}
                      minValue={minfreq / 10}
                      maxValue={maxfreq / 10}
                      value={changefrequency / 10}
                      onChange={(value) => act('change_freq', { value })}
                    />
                    <Button
                      startIcon="times"
                      color="bad"
                      disabled={changefrequency === 0}
                      onClick={() => act('change_freq', { value: 10001 })}
                    />
                  </Table.Row>
                </Table>
              </Section>
            )}
            {type === 'relay' && (
              <Section title="Relay">
                <Button
                  startIcon={receiving ? 'volume-up' : 'volume-mute'}
                  color={receiving ? '' : 'bad'}
                  onClick={() => act('receive')}
                >
                  Receiving
                </Button>
                <Button
                  startIcon={broadcasting ? 'microphone' : 'microphone-slash'}
                  color={broadcasting ? '' : 'bad'}
                  onClick={() => act('broadcast')}
                >
                  Broadcasting
                </Button>
              </Section>
            )}
            <Section title="Linked Network Entities">
              <Table>
                {linked.map((entry) => (
                  <Table.Row key={entry.id} className="candystripe">
                    <Table.Cell bold>
                      {entry.index}. {entry.id} ({entry.name})
                    </Table.Cell>
                    {!!multitool && (
                      <Button
                        startIcon="times"
                        color="bad"
                        disabled={!multitool}
                        onClick={() => act('unlink', { value: entry.index })}
                      />
                    )}
                  </Table.Row>
                ))}
              </Table>
            </Section>
            <Section title="Filtered Frequencies">
              <Table>
                {frequencies.map((entry) => (
                  <Table.Row key={frequencies.i} className="candystripe">
                    <Table.Cell bold>{entry / 10} kHz</Table.Cell>
                    <Table.Cell>
                      {channels.find((channel) => channel.freq === entry) && (
                        <Box
                          inline
                          color={
                            channels.find((channel) => channel.freq === entry)
                              .color
                          }
                          ml={2}
                        >
                          [
                          {
                            channels.find((channel) => channel.freq === entry)
                              .name
                          }
                          ]
                        </Box>
                      )}
                    </Table.Cell>
                    <Table.Cell />
                    {!!multitool && (
                      <Button
                        startIcon="times"
                        color="bad"
                        disabled={!multitool}
                        onClick={() => act('delete', { value: entry })}
                      />
                    )}
                  </Table.Row>
                ))}
                {!!multitool && (
                  <Table.Row className="candystripe" collapsing>
                    <Table.Cell>Add Frequency</Table.Cell>
                    <Table.Cell>
                      {channels.find(
                        (channel) => channel.freq === frequency,
                      ) && (
                        <Box
                          inline
                          color={
                            channels.find(
                              (channel) => channel.freq === frequency,
                            ).color
                          }
                          ml={2}
                        >
                          [
                          {
                            channels.find(
                              (channel) => channel.freq === frequency,
                            ).name
                          }
                          ]
                        </Box>
                      )}
                    </Table.Cell>
                    <Table.Cell>
                      <NumberInput
                        animate
                        unit="kHz"
                        step={0.2}
                        minValue={minfreq / 10}
                        maxValue={maxfreq / 10}
                        value={frequency / 10}
                        onChange={(value) => act('tempfreq', { value })}
                      />
                    </Table.Cell>
                    <Button
                      startIcon="plus"
                      disabled={!multitool}
                      onClick={() => act('freq')}
                    />
                  </Table.Row>
                )}
              </Table>
            </Section>
            {type === 'server' && (
              <Section
                title="Frequencies Settings"
                buttons={
                  <Button
                    startIcon="plus"
                    color="good"
                    onClick={() => act('add_freq_info')}
                  />
                }
              >
                <Table>
                  {frequencyinfos.map((freq) => (
                    <Table.Row key={freq.frequency} className="candystripe">
                      <Stack justify="space-between" align="center">
                        <Stack.Item bold>{freq.frequency / 10} kHz</Stack.Item>
                        <Stack.Item>
                          <Box inline color={freq.color} ml={2}>
                            [{freq.name}]
                          </Box>
                        </Stack.Item>
                        <Stack.Item>
                          {!!multitool && (
                            <>
                              <Button
                                startIcon="wrench"
                                color="good"
                                disabled={!multitool}
                                onClick={() =>
                                  act('modify_freq_info', {
                                    freq: freq.frequency,
                                  })
                                }
                              />
                              <Button
                                startIcon="times"
                                color="bad"
                                disabled={!multitool}
                                onClick={() =>
                                  act('delete_freq_info', {
                                    freq: freq.frequency,
                                  })
                                }
                              />
                            </>
                          )}
                        </Stack.Item>
                      </Stack>
                    </Table.Row>
                  ))}
                </Table>
              </Section>
            )}
            {!!multitool && (
              <Section title="Multitool">
                {!!multibuff && (
                  <Box bold m={1}>
                    Current Buffer: {multibuff}
                  </Box>
                )}
                <LabeledControls m={1}>
                  <Button
                    startIcon="plus"
                    disabled={!multitool}
                    onClick={() => act('buffer')}
                  >
                    Add Machine
                  </Button>
                  <Button
                    startIcon="link"
                    disabled={!multibuff}
                    onClick={() => act('link')}
                  >
                    Link
                  </Button>
                  <Button
                    startIcon="times"
                    color="bad"
                    disabled={!multibuff}
                    onClick={() => act('flush')}
                  >
                    Flush
                  </Button>
                </LabeledControls>
              </Section>
            )}
          </Box>
        )}
      </Window.Content>
    </Window>
  );
};
