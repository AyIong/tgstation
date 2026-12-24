import * as z from 'zod';
import type { ChatPages } from '../chat/types';
import type { HighlightState } from './TextHighlight/types';

const viewSchema = z.object({
	activeTab: z.string(),
	visible: z.boolean(),
});

export const settingsSchema = z.object({
	adminMusicVolume: z.number(),
	eagerCommandBarSuggestions: z.boolean(),
	fontFamily: z.string(),
	fontSize: z.number(),
	initialized: z.boolean(),
	lineHeight: z.number(),
	statFontSize: z.number(),
	statLinked: z.boolean(),
	statTabsStyle: z.string(),
	theme: z.string(),
	version: z.number(),
	view: viewSchema,
	websocketEnabled: z.boolean(),
	websocketServer: z.string(),
});

export type SettingsState = z.infer<typeof settingsSchema>;

// Imported and loaded settings without chatpages
export interface MergedSettings extends SettingsState, HighlightState {}

// Full exported settings with chatpages
export interface ExportedSettings extends MergedSettings, ChatPages {}
