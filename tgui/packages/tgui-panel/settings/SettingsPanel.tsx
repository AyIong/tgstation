/**
 * @file
 * @copyright 2020 Aleksej Komarov
 * @license MIT
 */

import { Section, Stack, Tabs } from 'tgui-modern/components';
import { ChatPageSettings } from '../chat/ChatPageSettings';
import { SETTINGS_TABS } from './constants';
import { SettingsGeneral } from './SettingsGeneral';
import { SettingsStatPanel } from './SettingsStatPanel';
import { SettingsWebsocket } from './SettingsWebsocket';
import { TextHighlightSettings } from './TextHighlight';
import { useSettings } from './use-settings';

export function SettingsPanel() {
	const {
		settings: { view },
		updateSettings,
	} = useSettings();
	const { activeTab } = view;

	return (
		<Section fill fitted>
			<Stack fill vertical g={0}>
				<Stack.Item>
					<Tabs fluid>
						{SETTINGS_TABS.map((tab) => (
							<Tabs.Tab
								key={tab.id}
								selected={tab.id === activeTab}
								onClick={() =>
									updateSettings({
										view: {
											...view,
											activeTab: tab.id,
										},
									})
								}
							>
								{tab.name}
							</Tabs.Tab>
						))}
					</Tabs>
				</Stack.Item>
				<Stack.Divider />
				<Stack.Item grow>
					{activeTab === 'general' && <SettingsGeneral />}
					{activeTab === 'textHighlight' && <TextHighlightSettings />}
					{activeTab === 'chatPage' && <ChatPageSettings />}
					{activeTab === 'statPanel' && <SettingsStatPanel />}
					{activeTab === 'websocket' && <SettingsWebsocket />}
				</Stack.Item>
			</Stack>
		</Section>
	);
}
