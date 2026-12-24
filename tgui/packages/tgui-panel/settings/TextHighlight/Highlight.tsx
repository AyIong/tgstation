import { useMemo } from 'react';
import { Button, Section, Stack, TextArea } from 'tgui-modern/components';
import { extractRegex, useHighlights } from './helpers';
import { Settings } from './Settings';

export function Highlight(props) {
	const { id } = props;
	const {
		highlights: { highlightSettingById },
		updateHighlight,
		removeHighlight,
	} = useHighlights();

	const { enabled, highlightText } = highlightSettingById[id];
	const highlightRegex = useMemo(() => extractRegex(highlightText), [highlightText]);
	const isRegexValid = useMemo(() => {
		if (!highlightRegex) return true;
		try {
			new RegExp(highlightRegex, 'g');
			return true;
		} catch {
			return false;
		}
	}, [highlightRegex]);

	return (
		<Section>
			<Stack vertical>
				<Stack fill>
					<Stack.Item>
						<Button.Checkbox
							checked={!!enabled}
							onClick={() =>
								updateHighlight({
									id,
									enabled: !enabled,
								})
							}
						>
							Enabled
						</Button.Checkbox>
					</Stack.Item>
					<Stack.Item grow>
						<Settings id={id} />
					</Stack.Item>
					<Stack.Item>
						<Button variant="transparent" startIcon="times" onClick={() => removeHighlight(id)}>
							Delete
						</Button>
					</Stack.Item>
				</Stack>
				<Stack.Item>
					<TextArea
						fluid
						height="3lh"
						value={highlightText}
						placeholder="Put words to highlight here. Separate terms with commas, i.e. (term1, term2, term3)"
						style={{ outlineColor: isRegexValid ? '' : 'red' }}
						onBlur={(value) =>
							updateHighlight({
								id: id,
								highlightText: value,
							})
						}
					/>
				</Stack.Item>
			</Stack>
		</Section>
	);
}
