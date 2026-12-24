import { useState } from 'react';
import {
	Button,
	Collapsible,
	Input,
	LabeledList,
	Popup,
	Section,
	Slider,
	Stack,
} from 'tgui-modern/components';
import { toFixed } from 'tgui-modern/math';
import { capitalize } from 'tgui-modern/string';
import { chatRenderer } from '../chat/renderer';
import { FONTS, THEMES } from './constants';
import { resetPaneSplitters, setEditPaneSplitters } from './scaling';
import { exportChatSettings, importChatSettings } from './settingsImExport';
import { useSettings } from './use-settings';

export function SettingsGeneral() {
	return (
		<Stack fill vertical>
			<Section scrollable>
				<SettingsList />
			</Section>
			<Section>
				<Stack>
					<Stack.Item grow>
						<Button.Confirm
							startIcon="trash"
							tooltip="Очистить историю чата"
							onClick={() => chatRenderer.clearChat()}
						>
							Очистить чат
						</Button.Confirm>
					</Stack.Item>
					<Stack.Item>
						<More />
					</Stack.Item>
				</Stack>
			</Section>
		</Stack>
	);
}

function SettingsList() {
	const { settings, updateSettings } = useSettings();
	const [freeFont, setFreeFont] = useState(false);

	const [editingPanes, setEditingPanes] = useState(false);

	return (
		<LabeledList>
			<LabeledList.Item label="Theme">
				{THEMES.map((THEME) => (
					<Button
						key={THEME}
						selected={settings.theme === THEME}
						variant="transparent"
						onClick={() =>
							updateSettings({
								theme: THEME,
							})
						}
					>
						{capitalize(THEME)}
					</Button>
				))}
			</LabeledList.Item>
			<LabeledList.Item label="UI sizes">
				<Stack>
					<Stack.Item>
						<Button
							onClick={() =>
								setEditingPanes((val) => {
									setEditPaneSplitters(!val);
									return !val;
								})
							}
							color={editingPanes ? 'red' : undefined}
							startIcon={editingPanes ? 'save' : undefined}
						>
							{editingPanes ? 'Save' : 'Adjust UI Sizes'}
						</Button>
					</Stack.Item>
					<Stack.Item>
						<Button onClick={resetPaneSplitters} startIcon="refresh" color="red">
							Reset
						</Button>
					</Stack.Item>
				</Stack>
			</LabeledList.Item>
			<LabeledList.Item label="Font style">
				{!freeFont ? (
					<Collapsible
						title={settings.fontFamily}
						width="100%"
						buttons={
							<Button
								startIcon={freeFont ? 'lock-open' : 'lock'}
								color={freeFont ? 'good' : 'bad'}
								onClick={() => {
									setFreeFont(!freeFont);
								}}
							>
								Custom font
							</Button>
						}
					>
						{FONTS.map((FONT) => (
							<Button
								key={FONT}
								fontFamily={FONT}
								selected={settings.fontFamily === FONT}
								variant="transparent"
								onClick={() =>
									updateSettings({
										fontFamily: FONT,
									})
								}
							>
								{FONT}
							</Button>
						))}
					</Collapsible>
				) : (
					<Stack>
						<Input
							fluid
							value={settings.fontFamily}
							onBlur={(value) =>
								updateSettings({
									fontFamily: value,
								})
							}
						/>
						<Button
							ml={0.5}
							startIcon={freeFont ? 'lock-open' : 'lock'}
							color={freeFont ? 'good' : 'bad'}
							onClick={() => {
								setFreeFont(!freeFont);
							}}
						>
							Custom font
						</Button>
					</Stack>
				)}
			</LabeledList.Item>
			<LabeledList.Item label="Font size">
				<Slider
					width="100%"
					step={1}
					minValue={8}
					maxValue={32}
					value={settings.fontSize}
					unit="px"
					format={(value) => toFixed(value)}
					onChange={(value) => updateSettings({ fontSize: value })}
				/>
			</LabeledList.Item>
			<LabeledList.Item label="Line height">
				<Slider
					width="100%"
					step={0.01}
					minValue={0.8}
					maxValue={5}
					value={settings.lineHeight}
					format={(value) => toFixed(value, 2)}
					onChange={(value) =>
						updateSettings({
							lineHeight: value,
						})
					}
				/>
			</LabeledList.Item>
			<LabeledList.Item label="Command bar">
				<Button.Checkbox
					checked={settings.eagerCommandBarSuggestions}
					onClick={() =>
						updateSettings({
							eagerCommandBarSuggestions: !settings.eagerCommandBarSuggestions,
						})
					}
				>
					Show suggestions while typing
				</Button.Checkbox>
			</LabeledList.Item>
		</LabeledList>
	);
}

function More() {
	return (
		<Popup position="top" trigger={<Button endIcon="gears">Показать ещё</Button>}>
			<Stack vertical>
				<Button.File
					accept=".json"
					startIcon="arrow-up-from-bracket"
					tooltip="Испортировать .json файл настроек."
					onSelectFiles={importChatSettings}
				>
					Импорт
				</Button.File>
				<Button
					startIcon="compact-disc"
					tooltip="Экспортировать текущие настройки чата в .json файл."
					onClick={exportChatSettings}
				>
					Экспорт
				</Button>
				<Button
					startIcon="save"
					tooltip="Сохраняет всю историю текущей вкладки в HTML файл."
					onClick={() => chatRenderer.saveToDisk()}
				>
					Сохранить лог
				</Button>
			</Stack>
		</Popup>
	);
}
