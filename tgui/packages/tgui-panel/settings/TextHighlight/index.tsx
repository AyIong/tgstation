import { Button, NoticeBox, ScrollArea, Section, Stack } from 'tgui-modern/components';
import { chatRenderer } from 'tgui-panel/chat/renderer';
import { WARN_AFTER_HIGHLIGHT_AMT } from '../constants';
import { Highlight } from './Highlight';
import { useHighlights } from './helpers';

export function TextHighlightSettings() {
	const {
		highlights: { highlightSettings },
		addHighlight,
	} = useHighlights();

	return (
		<Stack fill vertical g={0}>
			{highlightSettings.length >= WARN_AFTER_HIGHLIGHT_AMT && (
				<NoticeBox danger>
					Large amounts of highlights can potentially cause performance issues!
				</NoticeBox>
			)}
			<ScrollArea>
				<Stack fill vertical border>
					{highlightSettings.map((id, i) => (
						<Highlight key={i} id={id} />
					))}
				</Stack>
			</ScrollArea>
			<Section>
				<Stack fill>
					<Stack.Item grow>
						<Button variant="transparent" startIcon="plus" onClick={() => addHighlight()}>
							Add Highlight Setting
						</Button>
					</Stack.Item>
					<Stack.Item>
						<Button
							startIcon="check"
							tooltip="Can freeze the chat for a while."
							onClick={() => chatRenderer.rebuildChat()}
						>
							Apply now
						</Button>
					</Stack.Item>
				</Stack>
			</Section>
		</Stack>
	);
}
