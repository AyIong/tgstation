import { useState } from 'react';
import {
  Button,
  LabeledControls,
  NoticeBox,
  RoundGauge,
  Section,
  Stack,
} from 'tgui-modern/components';
import { toFixed } from 'tgui-modern/math';

import { useBackend } from '../backend';
import { Window } from '../layouts';

const TAB2NAME = [
  {
    title: 'Debugging',
    blurb: 'Where useless shit goes to die',
    gauge: 5,
    component: () => DebuggingTab,
  },
  {
    title: 'Helpful',
    blurb: 'Where fuckwits put logging',
    gauge: 25,
    component: () => HelpfulTab,
  },
  {
    title: 'Fun',
    blurb: 'How I ran an """event"""',
    gauge: 75,
    component: () => FunTab,
  },
  {
    title: 'Only Fun For You',
    blurb: 'How I spent my last day adminning',
    gauge: 95,
    component: () => FunForYouTab,
  },
];

const lineHeightNormal = 2.79;
const buttonWidthNormal = 12.9;
const lineHeightDebug = 6.09;

const DebuggingTab = (props) => {
  const { act } = useBackend();
  return (
    <Stack fill vertical>
      <Stack.Item>
        <Button
          color="average"
          lineHeight={lineHeightDebug}
          startIcon="question"
          fluid
          onClick={() => act('maint_access_engiebrig')}
        >
          Change all maintenance doors to engie/brig access only
        </Button>
      </Stack.Item>
      <Stack.Item>
        <Button
          color="average"
          lineHeight={lineHeightDebug}
          startIcon="question"
          fluid
          onClick={() => act('maint_access_brig')}
        >
          Change all maintenance doors to brig access only
        </Button>
      </Stack.Item>
      <Stack.Item>
        <Button
          color="average"
          lineHeight={lineHeightDebug}
          startIcon="question"
          fluid
          onClick={() => act('infinite_sec')}
        >
          Remove cap on security officers
        </Button>
      </Stack.Item>
    </Stack>
  );
};

const HelpfulTab = (props) => {
  const { act } = useBackend();
  return (
    <Stack fill vertical>
      <Stack.Item>
        <Stack fill>
          <Stack.Item>
            <NoticeBox
              mb={-0.5}
              width={buttonWidthNormal}
              height={lineHeightNormal}
            >
              Your admin button here, coder!
            </NoticeBox>
          </Stack.Item>
          <Stack.Item>
            <Button
              startIcon="plus"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('clear_virus')}
            >
              Cure all diseases
            </Button>
          </Stack.Item>
          <Stack.Item>
            <Button
              startIcon="biohazard"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('virus')}
            >
              Trigger Outbreak
            </Button>
          </Stack.Item>
        </Stack>
      </Stack.Item>
      <Stack.Item>
        <Stack fill>
          <Stack.Item>
            <Button
              startIcon="plane-slash"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('fix_gravity')}
            >
              Fix station gravity
            </Button>
          </Stack.Item>
          <Stack.Item>
            <Button
              startIcon="grin-beam-sweat"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('blackout')}
            >
              Break all lights
            </Button>
          </Stack.Item>
          <Stack.Item>
            <Button
              startIcon="magic"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('whiteout')}
            >
              Fix all lights
            </Button>
          </Stack.Item>
        </Stack>
      </Stack.Item>
      <Stack.Item>
        <Stack fill>
          <Stack.Item>
            <Button
              startIcon="bomb"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('list_bombers')}
            >
              List Bombers
            </Button>
          </Stack.Item>
          <Stack.Item>
            <Button
              startIcon="signal"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('list_signalers')}
            >
              List Signalers
            </Button>
          </Stack.Item>
          <Stack.Item>
            <Button
              startIcon="robot"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('list_lawchanges')}
            >
              List laws
            </Button>
          </Stack.Item>
        </Stack>
      </Stack.Item>
      <Stack.Item>
        <Stack fill>
          <Stack.Item>
            <Button
              startIcon="address-book"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('manifest')}
            >
              Show Manifest
            </Button>
          </Stack.Item>
          <Stack.Item>
            <Button
              startIcon="dna"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('dna')}
            >
              Show DNA
            </Button>
          </Stack.Item>
          <Stack.Item>
            <Button
              startIcon="fingerprint"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('fingerprints')}
            >
              Show Fingerprints
            </Button>
          </Stack.Item>
        </Stack>
      </Stack.Item>
      <Stack.Item>
        <Stack fill>
          <Stack.Item>
            <Button
              startIcon="flag"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('ctfbutton')}
            >
              Toggle CTF
            </Button>
          </Stack.Item>
          <Stack.Item>
            <Button
              startIcon="sync-alt"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('tdomereset')}
            >
              Reset Thunderdome
            </Button>
          </Stack.Item>
          <Stack.Item>
            <NoticeBox
              mb={-0.5}
              width={buttonWidthNormal}
              height={lineHeightNormal}
            >
              Your admin button here, coder!
            </NoticeBox>
          </Stack.Item>
        </Stack>
      </Stack.Item>
      <Stack.Item>
        <Stack fill>
          <Stack.Item>
            <Button
              startIcon="pencil-alt"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('set_name')}
            >
              Rename Station
            </Button>
          </Stack.Item>
          <Stack.Item>
            <Button
              startIcon="eraser"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('reset_name')}
            >
              Default Station Name
            </Button>
          </Stack.Item>
          <Stack.Item>
            {/* BANDASTATION EDIT START - Gamma Shuttle */}
            <Button
              startIcon="shuttle-space"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('move_gamma_shuttle')}
            >
              Move Gamma Shuttle
            </Button>
            {/* BANDASTATION EDIT END - Gamma Shuttle */}
          </Stack.Item>
        </Stack>
      </Stack.Item>
    </Stack>
  );
};

const FunTab = (props) => {
  const { act } = useBackend();
  return (
    <Stack fill vertical>
      <Stack.Item>
        <Stack fill>
          <Stack.Item>
            <Button
              startIcon="robot"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('makeNerd')}
            >
              Make N.E.R.D.
            </Button>
          </Stack.Item>
          <Stack.Item>
            <Button
              startIcon="flag"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('ctf_instagib')}
            >
              CTF Instagib Mode
            </Button>
          </Stack.Item>
          <Stack.Item>
            <Button
              startIcon="plus"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('mass_heal')}
            >
              Mass Heal everyone
            </Button>
          </Stack.Item>
        </Stack>
      </Stack.Item>
      <Stack.Item>
        <Stack fill>
          <Stack.Item>
            <Button
              startIcon="bolt"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('power')}
            >
              All areas powered
            </Button>
          </Stack.Item>
          <Stack.Item>
            <Button
              startIcon="moon"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('unpower')}
            >
              All areas unpowered
            </Button>
          </Stack.Item>
          <Stack.Item>
            <Button
              startIcon="plug"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('quickpower')}
            >
              recharge SMESs
            </Button>
          </Stack.Item>
        </Stack>
      </Stack.Item>
      <Stack.Item>
        <Stack fill>
          <Stack.Item>
            <Button
              startIcon="user-ninja"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('anon_name')}
            >
              Anonymous Names
            </Button>
          </Stack.Item>
          <Stack.Item>
            <Button
              startIcon="robot"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('tripleAI')}
            >
              Triple AI mode
            </Button>
          </Stack.Item>
          <Stack.Item>
            <Button
              startIcon="bullhorn"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('onlyone')}
            >
              THERE CAN ONLY BE-
            </Button>
          </Stack.Item>
        </Stack>
      </Stack.Item>
      <Stack.Item>
        <Stack fill>
          <Stack.Item>
            <Button
              startIcon="grin-beam-sweat"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('guns')}
            >
              Summon Guns
            </Button>
          </Stack.Item>
          <Stack.Item>
            <Button
              startIcon="magic"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('magic')}
            >
              Summon Magic
            </Button>
          </Stack.Item>
          <Stack.Item>
            <Button
              startIcon="meteor"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('events')}
            >
              Summon Events
            </Button>
          </Stack.Item>
        </Stack>
      </Stack.Item>
      <Stack.Item>
        <Stack fill>
          <Stack.Item>
            <Button
              startIcon="hammer"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('eagles')}
            >
              Egalitarian Station
            </Button>
          </Stack.Item>
          <Stack.Item>
            <Button
              startIcon="house"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('send_shuttle_back')}
            >
              Send Shuttle Back
            </Button>
          </Stack.Item>
          <Stack.Item>
            <Button
              startIcon="oil-well"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('ore_vents')}
            >
              Tap Ore Vents
            </Button>
          </Stack.Item>
        </Stack>
      </Stack.Item>
      <Stack.Item>
        <Stack fill>
          <Stack.Item>
            <Button
              startIcon="bullseye"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('customportal')}
            >
              Custom Portal Storm
            </Button>
          </Stack.Item>
          <Stack.Item>
            <Button
              startIcon="bomb"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('changebombcap')}
            >
              Change Bomb Cap
            </Button>
          </Stack.Item>
          <Stack.Item>
            <Button
              startIcon="dollar-sign"
              lineHeight={lineHeightNormal}
              width={buttonWidthNormal}
              onClick={() => act('department_cooldown_override')}
            >
              Dpt Order Cooldown
            </Button>
          </Stack.Item>
        </Stack>
      </Stack.Item>
    </Stack>
  );
};

const FunForYouTab = (props) => {
  const { act } = useBackend();
  return (
    <Stack fill vertical>
      <Stack.Item>
        <Stack>
          <Stack.Item>
            <NoticeBox danger mb={0} width={19.6}>
              <Button
                color="red"
                startIcon="user-secret"
                fluid
                onClick={() => act('antag_all')}
              >
                Everyone is the antag
              </Button>
            </NoticeBox>
          </Stack.Item>
          <Stack.Item>
            <NoticeBox danger width={19.6} mb={0}>
              <Button
                color="red"
                startIcon="brain"
                fluid
                onClick={() => act('massbraindamage')}
              >
                Everyone gets brain damage
              </Button>
            </NoticeBox>
          </Stack.Item>
        </Stack>
      </Stack.Item>
      <Stack.Item>
        <Stack>
          <Stack.Item>
            <NoticeBox danger mb={0} width={19.6}>
              <Button
                color="red"
                startIcon="hand-lizard"
                fluid
                onClick={() => act('allspecies')}
              >
                Change everyone's species
              </Button>
            </NoticeBox>
          </Stack.Item>
          <Stack.Item>
            <NoticeBox danger width={19.6} mb={0}>
              <Button
                color="red"
                startIcon="paw"
                fluid
                onClick={() => act('monkey')}
              >
                Change everyone to monkeys
              </Button>
            </NoticeBox>
          </Stack.Item>
        </Stack>
      </Stack.Item>
      <Stack.Item>
        <NoticeBox danger mb={0}>
          <Button
            color="black"
            startIcon="fire"
            fluid
            onClick={() => act('floorlava')}
          >
            The floor is lava! (DANGEROUS: extremely lame)
          </Button>
        </NoticeBox>
      </Stack.Item>
      <Stack.Item>
        <NoticeBox danger mb={0}>
          <Button
            color="black"
            startIcon="fire"
            fluid
            onClick={() => act('anime')}
          >
            Chinese Cartoons! (DANGEROUS: no going back, also fuck you)
          </Button>
        </NoticeBox>
      </Stack.Item>
      <Stack.Item>
        <Stack fill>
          <Stack.Item>
            <NoticeBox danger width={19.6} mb={0}>
              <Button
                color="red"
                startIcon="cat"
                fluid
                onClick={() => act('masspurrbation')}
              >
                Mass Purrbation
              </Button>
            </NoticeBox>
          </Stack.Item>
          <Stack.Item>
            <NoticeBox info width={19.6} mb={0}>
              <Button
                color="blue"
                startIcon="user"
                fluid
                onClick={() => act('massremovepurrbation')}
              >
                Cure Purrbation
              </Button>
            </NoticeBox>
          </Stack.Item>
        </Stack>
      </Stack.Item>
      <Stack.Item>
        <Stack fill>
          <Stack.Item>
            <NoticeBox danger width={19.6} mb={0}>
              <Button
                color="red"
                startIcon="explosion"
                fluid
                onClick={() => act('cascade')}
              >
                CASCAAADE
              </Button>
            </NoticeBox>
          </Stack.Item>
          <Stack.Item>
            <Stack fill>
              <Stack.Item>
                <NoticeBox danger width={19.6} mb={0}>
                  <Button
                    color="red"
                    startIcon="burst"
                    fluid
                    onClick={() => act('meteormode')}
                  >
                    Toggle Meteor Mode
                  </Button>
                </NoticeBox>
              </Stack.Item>
            </Stack>
          </Stack.Item>
        </Stack>
      </Stack.Item>
      <Stack.Item>
        <Stack>
          <Stack.Item>
            <NoticeBox danger width={19.6} mb={0}>
              <Button
                color="red"
                startIcon="flushed"
                fluid
                onClick={() => act('massimmerse')}
              >
                Fully Immerse Everyone
              </Button>
            </NoticeBox>
          </Stack.Item>
          <Stack.Item>
            <NoticeBox info width={19.6} mb={0}>
              <Button
                color="blue"
                startIcon="sync-alt"
                fluid
                onClick={() => act('unmassimmerse')}
              >
                Shatter the Immersion
              </Button>
            </NoticeBox>
          </Stack.Item>
        </Stack>
      </Stack.Item>
      <Stack.Item>
        <Stack fill>
          <Stack.Item>
            <NoticeBox danger width={19.6} mb={0}>
              <Button
                color="red"
                startIcon="comment-slash"
                fluid
                onClick={() => act('towerOfBabel')}
              >
                Tower of Babel
              </Button>
            </NoticeBox>
          </Stack.Item>
          <Stack.Item>
            <NoticeBox info width={19.6} mb={0}>
              <Button
                color="blue"
                startIcon="comment"
                fluid
                onClick={() => act('cureTowerOfBabel')}
              >
                Undo Tower of Babel
              </Button>
            </NoticeBox>
          </Stack.Item>
        </Stack>
      </Stack.Item>
    </Stack>
  );
};

export const Secrets = (props) => {
  const { act, data } = useBackend();
  const { is_debugger, is_funmin } = data;
  const [tabIndex, setTabIndex] = useState(2);
  const TabComponent = TAB2NAME[tabIndex - 1].component();

  return (
    <Window title="Secrets Panel" width={500} height={520} theme="admin">
      <Window.Content>
        <Stack direction="column" height="100%">
          <Stack.Item mb={1}>
            <Section
              title="Secrets"
              buttons={
                <>
                  <Button
                    color="blue"
                    startIcon="address-card"
                    onClick={() => act('admin_log')}
                  >
                    Admin Log
                  </Button>
                  <Button
                    color="blue"
                    startIcon="eye"
                    onClick={() => act('show_admins')}
                  >
                    Show Admins
                  </Button>
                </>
              }
            >
              <Stack mx={-0.5} align="stretch" justify="center">
                <Stack.Item bold>
                  <NoticeBox color="black">
                    &quot;The first rule of adminbuse is: you don&apos;t talk
                    about the adminbuse.&quot;
                  </NoticeBox>
                </Stack.Item>
              </Stack>
              <Stack
                textAlign="center"
                mx={-0.5}
                align="stretch"
                justify="center"
              >
                <Stack.Item ml={-10} mr={1}>
                  <Button
                    selected={tabIndex === 2}
                    startIcon="check-circle"
                    onClick={() => setTabIndex(2)}
                  >
                    Helpful
                  </Button>
                </Stack.Item>
                <Stack.Item ml={1}>
                  <Button
                    disabled={is_funmin === 0}
                    selected={tabIndex === 3}
                    startIcon="smile"
                    onClick={() => setTabIndex(3)}
                  >
                    Fun
                  </Button>
                </Stack.Item>
              </Stack>
              <Stack mx={-0.5} align="stretch" justify="center">
                <Stack.Item mt={1}>
                  <Button
                    disabled={is_debugger === 0}
                    selected={tabIndex === 1}
                    startIcon="glasses"
                    onClick={() => setTabIndex(1)}
                  >
                    Debugging
                  </Button>
                </Stack.Item>
                <Stack.Item>
                  <LabeledControls>
                    <LabeledControls.Item
                      minWidth="66px"
                      label="Chances of admin complaint"
                    >
                      <RoundGauge
                        size={2}
                        value={TAB2NAME[tabIndex - 1].gauge}
                        minValue={0}
                        maxValue={100}
                        alertAfter={100 * 0.7}
                        ranges={{
                          good: [-2, 100 * 0.25],
                          average: [100 * 0.25, 100 * 0.75],
                          bad: [100 * 0.75, 100],
                        }}
                        format={(value) => `${toFixed(value)}%`}
                      />
                    </LabeledControls.Item>
                  </LabeledControls>
                </Stack.Item>
                <Stack.Item mt={1}>
                  <Button
                    disabled={is_funmin === 0}
                    selected={tabIndex === 4}
                    startIcon="smile-wink"
                    onClick={() => setTabIndex(4)}
                  >
                    Only Fun For You
                  </Button>
                </Stack.Item>
              </Stack>
            </Section>
          </Stack.Item>
          <Stack.Item grow={1}>
            <Section
              fill={false}
              title={
                TAB2NAME[tabIndex - 1].title +
                ' Or: ' +
                TAB2NAME[tabIndex - 1].blurb
              }
            >
              <TabComponent />
            </Section>
          </Stack.Item>
        </Stack>
      </Window.Content>
    </Window>
  );
};
