import {
  Button,
  ColorBox,
  Section,
  Stack,
  Table,
} from 'tgui-modern/components';

import { useBackend } from '../backend';
import { NtosWindow } from '../layouts';
import type { NTOSData } from '../layouts/NtosWindow';

export enum alert_relevancies {
  ALERT_RELEVANCY_SAFE,
  ALERT_RELEVANCY_WARN,
  ALERT_RELEVANCY_PERTINENT,
}

export const NtosMain = (props) => {
  const { act, data } = useBackend<NTOSData>();
  const {
    alert_style,
    alert_color,
    alert_name,
    PC_device_theme,
    show_imprint,
    programs = [],
    has_light,
    light_on,
    comp_light_color,
    removable_media = [],
    login,
    proposed_login,
    pai,
  } = data;
  const filtered_programs = programs.filter(
    (program) => program.header_program,
  );

  return (
    <NtosWindow
      title={
        (PC_device_theme === 'syndicate' && 'Syndix Главное Меню') ||
        'NtOS Главное Меню'
      }
      width={400}
      height={500}
      z
    >
      <NtosWindow.Content scrollable>
        {Boolean(
          removable_media.length ||
            programs.some((program) => program.header_program),
        ) && (
          <Section>
            <Stack>
              {filtered_programs.map((app) => (
                <Stack.Item key={app.name}>
                  <Button
                    startIcon={app.icon}
                    onClick={() =>
                      act('PC_runprogram', {
                        name: app.name,
                      })
                    }
                  >
                    {app.desc}
                  </Button>
                </Stack.Item>
              ))}
              <Stack.Item right={0}>
                <Button
                  className={
                    alert_style === alert_relevancies.ALERT_RELEVANCY_PERTINENT
                      ? 'alertIndicator alertBlink'
                      : 'alertIndicator'
                  }
                  textColor={
                    alert_style === alert_relevancies.ALERT_RELEVANCY_SAFE
                      ? alert_color
                      : '#000000'
                  }
                  backgroundColor={
                    alert_style === alert_relevancies.ALERT_RELEVANCY_SAFE
                      ? '#0000000'
                      : alert_color
                  }
                  tooltip="The current alert level. Indicator becomes more intense when there is a threat, moreso if your department is responsible for handling it."
                >
                  {alert_name}
                </Button>
              </Stack.Item>
            </Stack>
            <Stack>
              {removable_media.map((device) => (
                <Stack.Item key={device} mt={1}>
                  <Button
                    fluid
                    startIcon="eject"
                    onClick={() => act('PC_Eject_Disk', { name: device })}
                    disabled={!device}
                  >
                    {device}
                  </Button>
                </Stack.Item>
              ))}
            </Stack>
          </Section>
        )}
        <Section
          title="Детали"
          buttons={
            <>
              {!!has_light && (
                <>
                  <Button onClick={() => act('PC_light_color')}>
                    <ColorBox color={comp_light_color} />
                  </Button>
                  <Button
                    startIcon="lightbulb"
                    color={light_on ? 'good' : 'bad'}
                    selected={light_on}
                    onClick={() => act('PC_toggle_light')}
                  />
                </>
              )}
              <Button
                startIcon="eject"
                disabled={!proposed_login.IDInserted}
                onClick={() => act('PC_Eject_Disk', { name: 'ID' })}
              >
                Вытащить ID
              </Button>
              {!!show_imprint && (
                <Button
                  startIcon="dna"
                  disabled={
                    !proposed_login.IDName ||
                    (proposed_login.IDName === login.IDName &&
                      proposed_login.IDJob === login.IDJob)
                  }
                  onClick={() => act('PC_Imprint_ID', { name: 'ID' })}
                >
                  Привязать ID
                </Button>
              )}
            </>
          }
        >
          <Table>
            <Table.Row>
              Имя на ID:{' '}
              {show_imprint
                ? login.IDName +
                  ' ' +
                  (proposed_login.IDName ? `(${proposed_login.IDName})` : '')
                : (proposed_login.IDName ?? '')}
            </Table.Row>
            <Table.Row>
              Назначение:{' '}
              {show_imprint
                ? login.IDJob +
                  ' ' +
                  (proposed_login.IDJob ? `(${proposed_login.IDJob})` : '')
                : (proposed_login.IDJob ?? '')}
            </Table.Row>
          </Table>
        </Section>
        {!!pai && (
          <Section title="пИИ">
            <Table>
              <Table.Row>
                <Table.Cell>
                  <Button
                    fluid
                    startIcon="eject"
                    variant="transparent"
                    onClick={() =>
                      act('PC_Pai_Interact', {
                        option: 'eject',
                      })
                    }
                  >
                    Вытащить пИИ
                  </Button>
                </Table.Cell>
              </Table.Row>
              <Table.Row>
                <Table.Cell>
                  <Button
                    fluid
                    startIcon="cat"
                    variant="transparent"
                    onClick={() =>
                      act('PC_Pai_Interact', {
                        option: 'interact',
                      })
                    }
                  >
                    Настроить пИИ
                  </Button>
                </Table.Cell>
              </Table.Row>
            </Table>
          </Section>
        )}
        <ProgramsTable />
      </NtosWindow.Content>
    </NtosWindow>
  );
};

const ProgramsTable = (props) => {
  const { act, data } = useBackend<NTOSData>();
  const { programs = [] } = data;
  // add the program filename to this list to have it excluded from the main menu program list table
  const filtered_programs = programs.filter(
    (program) => !program.header_program,
  );

  return (
    <Section title="Программы">
      <Table>
        {filtered_programs.map((program) => (
          <Table.Row key={program.name}>
            <Table.Cell>
              <Button
                fluid
                color={program.alert && 'yellow'}
                variant="transparent"
                startIcon={program.icon}
                onClick={() =>
                  act('PC_runprogram', {
                    name: program.name,
                  })
                }
              >
                {program.desc}
              </Button>
            </Table.Cell>
            <Table.Cell collapsing width="18px">
              {!!program.running && (
                <Button
                  variant="transparent"
                  startIcon="times"
                  tooltip="Закрыть программу"
                  tooltipPosition="left"
                  onClick={() =>
                    act('PC_killprogram', {
                      name: program.name,
                    })
                  }
                />
              )}
            </Table.Cell>
          </Table.Row>
        ))}
      </Table>
    </Section>
  );
};
