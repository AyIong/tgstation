/**
 * @file
 * @copyright 2020 Aleksej Komarov
 * @license MIT
 */

import { useAtom } from 'jotai';
import { Box, Button, Stack, Tabs } from 'tgui-modern/components';
import { settingsVisibleAtom } from '../settings/atoms';
import { useChatPages } from './use-chat-pages';

type UnreadCountWidgetProps = {
	value: number;
};

function UnreadCountWidget(props: UnreadCountWidgetProps) {
	const { value } = props;

	return <Box className="UnreadCount">{Math.min(value, 99)}</Box>;
}

export function ChatTabs(props) {
	const { addChatPage, changeChatPage, pages, pagesRecord, currentPageId } = useChatPages();

	const [, setSettingsVisible] = useAtom(settingsVisibleAtom);

	return (
		<Stack fill align="center">
			<Stack.Item>
				<Tabs textAlign="center">
					{pages.map((page) => {
						const actual = pagesRecord[page];
						return (
							<Tabs.Tab
								key={page}
								misc={
									!actual.hideUnreadCount &&
									actual.unreadCount > 0 && <UnreadCountWidget value={actual.unreadCount} />
								}
								selected={page === currentPageId}
								onClick={() => changeChatPage(actual)}
							>
								{actual.name}
							</Tabs.Tab>
						);
					})}
				</Tabs>
			</Stack.Item>
			<Stack.Item grow>
				<Button
					variant="transparent"
					startIcon="plus"
					onClick={() => {
						addChatPage();
						setSettingsVisible(true);
					}}
				/>
			</Stack.Item>
			<Stack>{props.children}</Stack>
		</Stack>
	);
}
