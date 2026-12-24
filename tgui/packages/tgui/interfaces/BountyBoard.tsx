import {
  BlockQuote,
  Box,
  Button,
  Collapsible,
  NumberInput,
  Section,
  Stack,
  TextArea,
} from 'tgui-modern/components';
import { formatMoney } from 'tgui-modern/format';

import { useBackend } from '../backend';
import { Window } from '../layouts';
import { UserDetails } from './Vending';

type Data = {
  accountName: string;
  requests: Request[];
  applicants: Applicant[];
  bountyValue: number;
  bountyText: string;
  user: User;
};

type Request = {
  name: string;
  owner: string;
  description: string;
  value: number;
  acc_number: number;
};

type Applicant = {
  name: string;
  request_id: number;
  requestee_id: number;
};

type User = {
  name: string;
};

export const BountyBoard = (props) => {
  return (
    <Window width={550} height={600}>
      <Window.Content scrollable>
        <BountyBoardContent />
      </Window.Content>
    </Window>
  );
};

export const BountyBoardContent = (props) => {
  const { act, data } = useBackend<Data>();
  const {
    accountName,
    requests = [],
    applicants = [],
    bountyValue,
    bountyText,
    user,
  } = data;
  const color = 'rgba(13, 13, 213, 0.7)';
  const backColor = 'rgba(50, 50, 170, 0.5)';
  return (
    <>
      <Section
        title={'User Details'}
        buttons={
          <Button startIcon="power-off" onClick={() => act('clear')}>
            Reset Account
          </Button>
        }
      >
        <UserDetails />
      </Section>
      <Stack mb={1}>
        <Stack.Item grow={1} basis={0}>
          {requests?.map((request) => (
            <Collapsible key={request.name} title={request.owner} width="300px">
              <Section key={request.name} width="300px">
                <Stack align="baseline">
                  <Stack.Item bold width="310px">
                    {request.owner}
                  </Stack.Item>
                  <Stack.Item width="100px">
                    {`${formatMoney(request.value)} cr`}
                  </Stack.Item>
                  <Stack.Item>
                    <Button
                      fluid
                      startIcon="pen-fancy"
                      disabled={request.owner === user.name}
                      onClick={() =>
                        act('apply', {
                          request: request.acc_number,
                        })
                      }
                    >
                      Apply
                    </Button>
                    <Button
                      fluid
                      startIcon="trash-alt"
                      color="red"
                      onClick={() =>
                        act('deleteRequest', {
                          request: request.acc_number,
                        })
                      }
                    >
                      Delete
                    </Button>
                  </Stack.Item>
                </Stack>
                <BlockQuote pt={1} align="center">
                  <i>&quot;{request.description}&quot;</i>
                </BlockQuote>
                <Section title="Request Applicants">
                  {applicants?.map(
                    (applicant) =>
                      applicant.request_id === request.acc_number && (
                        <Stack key={applicant.request_id}>
                          <Stack.Item
                            grow={1}
                            p={0.5}
                            backgroundColor={backColor}
                            width="500px"
                            textAlign="center"
                            style={{
                              border: `2px solid ${color}`,
                            }}
                          >
                            {applicant.name}
                          </Stack.Item>
                          <Stack.Item align="end">
                            <Button
                              fluid
                              p={1}
                              startIcon="cash-register"
                              tooltip="Pay out to this applicant."
                              onClick={() =>
                                act('payApplicant', {
                                  applicant: applicant.requestee_id,
                                  request: request.acc_number,
                                })
                              }
                            />
                          </Stack.Item>
                        </Stack>
                      ),
                  )}
                </Section>
              </Section>
            </Collapsible>
          ))}
        </Stack.Item>
        <Stack.Item>
          <Collapsible title="New Bounty" width="220px" color="green">
            <Section>
              <TextArea
                height="150px"
                width="200px"
                onBlur={(value) =>
                  act('bountyText', {
                    bountytext: value,
                  })
                }
              />
              <Box>
                <NumberInput
                  unit="cr"
                  minValue={1}
                  maxValue={1000}
                  value={bountyValue}
                  step={1}
                  width="80px"
                  onChange={(value) =>
                    act('bountyVal', {
                      bountyval: value,
                    })
                  }
                />
                <Button
                  startIcon="print"
                  disabled={user.name === 'Unknown'}
                  onClick={() => act('createBounty')}
                >
                  Submit bounty
                </Button>
              </Box>
            </Section>
          </Collapsible>
        </Stack.Item>
      </Stack>
    </>
  );
};
