/**
 * @file
 * @copyright 2020 Aleksej Komarov
 * @license MIT
 */

import { useAtom, useAtomValue } from 'jotai';
import { Button, Drawer, Layout, Section } from 'tgui-modern/components';
import { visibleAtom } from './audio/atoms';
import { NowPlayingWidget } from './audio/NowPlayingWidget';
import { ChatPanel } from './chat/ChatPanel';
import { ChatTabs } from './chat/ChatTabs';
import { useChatPersistence } from './chat/use-chat-persistence';
import { emotesAtom } from './emotes/atom';
import { EmotePanel } from './emotes/EmotePanel';
import { gameAtom } from './game/atoms';
import { useKeepAlive } from './game/use-keep-alive';
import { Notifications } from './Notifications';
import { PingIndicator } from './ping/PingIndicator';
import { ReconnectButton } from './reconnect';
import { SettingsPanel } from './settings/SettingsPanel';
import { useSettings } from './settings/use-settings';
import { CommandBar } from './verbs/CommandBar';

export function Panel() {
	const [emotes, setEmotes] = useAtom(emotesAtom);
	const [audioVisible, setAudioVisible] = useAtom(visibleAtom);
	const game = useAtomValue(gameAtom);
	const { settings } = useSettings();

	const toggleEmotes = () =>
		setEmotes((prev) => ({
			...prev,
			visible: !prev.visible,
		}));

	useChatPersistence();
	useKeepAlive();

	return (
		<Layout borderless className="window" theme={settings.theme}>
			<Section fitted>
				<ChatTabs>
					<PingIndicator />
					<Button
						color="gray"
						selected={emotes.visible}
						startIcon="face-grin-beam"
						tooltip="Панель эмоций"
						tooltipPosition="bottom"
						onClick={toggleEmotes}
					/>
					<Button
						color="gray"
						selected={audioVisible}
						startIcon="music"
						tooltip="Проигрыватель музыки"
						tooltipPosition="bottom"
						onClick={() => setAudioVisible((v) => !v)}
					/>
					<Drawer
						isOpen
						nonModal
						position="top"
						height="65%"
						trigger={<Button mr={1} startIcon="cog" tooltip="Настройки" />}
					>
						<SettingsPanel />
					</Drawer>
				</ChatTabs>
			</Section>
			<Drawer isOpen={audioVisible} position="top">
				<NowPlayingWidget />
			</Drawer>
			<Drawer isOpen={emotes.visible} position="top">
				<EmotePanel />
			</Drawer>
			<Layout.Content disableScroll>
				<ChatPanel lineHeight={settings.lineHeight} />
				<Overlays game={game} />
			</Layout.Content>
			<CommandBar />
		</Layout>
	);
}

function Overlays(props) {
	const { game } = props;
	return (
		<div className="chat-overlays">
			<Notifications>
				{game.connectionLostAt && (
					<Notifications.Item rightSlot={<ReconnectButton />}>
						Либо вы находитесь AFK, испытываете задержку, либо соединение прервано.
					</Notifications.Item>
				)}
				{game.roundRestartedAt && (
					<Notifications.Item>
						Соединение было закрыто, так как сервер перезапускается. Пожалуйста, подождите, пока вы
						автоматически восстановите подключение.
					</Notifications.Item>
				)}
			</Notifications>
		</div>
	);
}
