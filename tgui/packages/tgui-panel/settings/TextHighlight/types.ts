export type HighlightSetting = {
	highlightColor: string;
	highlightText: string;
	highlightWholeMessage: boolean;
	id: string;
	matchCase: boolean;
	matchWord: boolean;
	enabled: boolean;
	playSound: boolean;
	soundFile: string;
	soundVolume: number;
	/** Comma-separated job titles this highlight is limited to. Empty = all jobs. */
	jobFilter: string;
	/** Character names this highlight is limited to. Empty = all characters. */
	characterFilter: string[];
};

export type HighlightState = {
	highlightSettings: string[];
	highlightSettingById: Record<string, HighlightSetting>;
	highlightText: string;
	highlightColor: string;
};
