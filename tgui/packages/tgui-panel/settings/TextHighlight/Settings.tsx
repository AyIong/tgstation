import { useAtomValue } from 'jotai';
import { useMemo } from 'react';
import {
	Box,
	Button,
	ColorBox,
	Dropdown,
	Input,
	LabeledList,
	Modal,
	Popup,
	ScrollArea,
	Section,
	Slider,
	Stack,
} from 'tgui-modern/components';
import { toFixed } from 'tgui-modern/math';
import { characterProfilesAtom, currentCharacterAtom } from 'tgui-panel/game/atoms';
import { HIGHLIGHT_SOUND_OPTIONS, useHighlights } from './helpers';

export function Settings(props) {
	const { id } = props;

	const {
		highlights: { highlightSettingById },
		updateHighlight,
	} = useHighlights();

	const { jobFilter, characterFilter } = highlightSettingById[id];

	const currentCharacter = useAtomValue(currentCharacterAtom);
	const characterProfiles = useAtomValue(characterProfilesAtom);
	const jobCount = jobFilter.split(',').filter((str) => str.trim()).length;
	// Known characters plus any selected names no longer in the save slots,
	// so stale selections stay visible and can be unchecked
	const selectableCharacters = useMemo(() => {
		const known = new Set([...characterProfiles, ...characterFilter]);
		if (currentCharacter) {
			known.add(currentCharacter);
		}
		return [...known];
	}, [characterProfiles, characterFilter, currentCharacter]);

	function toggleCharacter(name: string): void {
		const draft = characterFilter.includes(name)
			? characterFilter.filter((entry) => entry !== name)
			: [...characterFilter, name];
		updateHighlight({
			id,
			characterFilter: draft,
		});
	}

	return (
		<Stack>
			<Modal
				title="Highlight settings"
				width="100%"
				height="100%"
				trigger={<Button variant="outlined" startIcon="gear" tooltip="More settings" />}
			>
				<ScrollArea>
					<Stack vertical>
						<Options id={id} />
						<Sound id={id} />
					</Stack>
				</ScrollArea>
			</Modal>
			<Popup
				position="bottom"
				trigger={
					<Button variant="transparent" startIcon="user">
						{characterFilter.length ? `Characters: ${characterFilter.length}` : 'Characters: all'}
					</Button>
				}
			>
				{selectableCharacters.length === 0 && (
					<Box p={0.5} fontSize="0.9em" color="label">
						No known characters yet.
						<br />
						Join the game once to fill this list.
					</Box>
				)}
				{selectableCharacters.map((name) => (
					<Button.Checkbox
						key={name}
						checked={characterFilter.includes(name)}
						onClick={() => toggleCharacter(name)}
					>
						{name}
					</Button.Checkbox>
				))}
			</Popup>
			<Popup
				position="bottom"
				style={{ width: '15em' }}
				trigger={
					<Button variant="transparent" startIcon="user-tag">
						{jobCount ? `Jobs: ${jobCount}` : 'Jobs: all'}
					</Button>
				}
			>
				<Input
					fluid
					placeholder="Job titles, e.g. (Captain, Assistant)"
					value={jobFilter}
					onBlur={(value) =>
						updateHighlight({
							id,
							jobFilter: value,
						})
					}
					onEnter={(value) => {
						updateHighlight({
							id,
							jobFilter: value,
						});
					}}
				/>
			</Popup>
		</Stack>
	);
}

function Options(props) {
	const { id } = props;
	const {
		highlights: { highlightSettingById },
		updateHighlight,
	} = useHighlights();

	const { highlightColor, highlightWholeMessage, matchWord, matchCase } = highlightSettingById[id];

	return (
		<Section
			title="Options"
			buttons={
				<Stack align="center">
					<Input
						monospace
						width="5em"
						placeholder="#ffffff"
						value={highlightColor}
						onBlur={(value) =>
							updateHighlight({
								id,
								highlightColor: value,
							})
						}
					/>
					<ColorBox color={highlightColor} />
				</Stack>
			}
		>
			<Stack vertical>
				<Button.Toggle
					toggled={highlightWholeMessage}
					title="Whole Message"
					onClick={() =>
						updateHighlight({
							id,
							highlightWholeMessage: !highlightWholeMessage,
						})
					}
				>
					Highlight entire message instead of just a words.
				</Button.Toggle>
				<Button.Toggle
					title="Exact"
					toggled={matchWord}
					onClick={() =>
						updateHighlight({
							id,
							matchWord: !matchWord,
						})
					}
				>
					Only exact matches (no extra letters before or after) will trigger. <br />
					Not compatible with punctuation. Overriden if regex is used.
				</Button.Toggle>
				<Button.Toggle
					title="Case"
					toggled={matchCase}
					onClick={() =>
						updateHighlight({
							id,
							matchCase: !matchCase,
						})
					}
				>
					Make highlight case-sensitive.
				</Button.Toggle>
			</Stack>
		</Section>
	);
}

function Sound(props) {
	const { id } = props;
	const {
		highlights: { highlightSettingById },
		updateHighlight,
	} = useHighlights();

	const { playSound, soundFile, soundVolume } = highlightSettingById[id];

	return (
		<Section
			title="Sound"
			buttons={
				<Button.Checkbox
					checked={!!playSound}
					tooltip="If this option is selected, a sound will play when the highlight is triggered."
					onClick={() =>
						updateHighlight({
							id,
							playSound: !playSound,
						})
					}
				>
					Enabled
				</Button.Checkbox>
			}
		>
			<LabeledList>
				<LabeledList.Item label="Sound">
					<Dropdown
						width="100%"
						options={HIGHLIGHT_SOUND_OPTIONS.map((option) => option.label)}
						selected={
							HIGHLIGHT_SOUND_OPTIONS.find((option) => option.value === soundFile)?.label ?? 'Beep'
						}
						disabled={!playSound}
						onSelected={(label) => {
							const option = HIGHLIGHT_SOUND_OPTIONS.find((item) => item.label === label);
							if (!option) {
								return;
							}
							updateHighlight({
								id,
								soundFile: option.value,
							});
						}}
					/>
				</LabeledList.Item>
				<LabeledList.Item label="Volume">
					<Slider
						minValue={0}
						maxValue={1}
						value={soundVolume}
						step={0.01}
						style={{
							opacity: playSound ? 1 : 0.45,
							pointerEvents: playSound ? 'auto' : 'none',
						}}
						format={(value) => `${toFixed(value * 100)}%`}
						onChange={(value) => {
							if (!playSound) {
								return;
							}
							updateHighlight({
								id,
								soundVolume: value,
							});
						}}
					/>
				</LabeledList.Item>
			</LabeledList>
		</Section>
	);
}
