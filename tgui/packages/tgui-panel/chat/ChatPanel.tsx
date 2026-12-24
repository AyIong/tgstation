/**
 * @file
 * @copyright 2020 Aleksej Komarov
 * @license MIT
 */

import { useAtom, useAtomValue } from 'jotai';
import { useEffect, useRef } from 'react';
import { Button, Section } from 'tgui-modern/components';
import { chatPagesRecordAtom, currentPageIdAtom, scrollTrackingAtom } from './atom';
import { chatRenderer } from './renderer';
import type { Page } from './types';

type Props = {
	fontSize?: string;
	lineHeight: string | number;
};

export function ChatPanel(props: Props) {
	const scrollableRef = useRef<HTMLDivElement>(null);
	const contentRef = useRef<HTMLDivElement>(null);
	const scrollTracking = useAtomValue(scrollTrackingAtom);
	// Page stuff
	const currentPageId = useAtomValue(currentPageIdAtom);
	const [pagesRecord, setPagesRecord] = useAtom(chatPagesRecordAtom);

	/** Mounts the renderer */
	useEffect(() => {
		const scrollableElement = scrollableRef.current;
		const contentElement = contentRef.current;
		if (scrollableElement && contentElement) {
			chatRenderer.mount(scrollableElement, contentElement);
		}
	}, []);

	/** Resets unread count when scroll tracking is enabled */
	useEffect(() => {
		if (scrollTracking) {
			const draft: Page = {
				...pagesRecord[currentPageId],
				unreadCount: 0,
			};

			setPagesRecord({
				...pagesRecord,
				[currentPageId]: draft,
			});
		}
	}, [scrollTracking]);

	/** Updates the style of the chat panel */
	useEffect(() => {
		chatRenderer.assignStyle({
			width: '100%',
			'white-space': 'pre-wrap',
			'font-size': props.fontSize,
			'line-height': props.lineHeight,
		});
	}, [props.fontSize, props.lineHeight]);

	return (
		<>
			<Section ref={scrollableRef} scrollable>
				<div ref={contentRef} />
			</Section>
			{!scrollTracking && (
				<Button
					className="Chat__scrollButton"
					startIcon="arrow-down"
					onClick={() => chatRenderer.scrollToBottom()}
				>
					Scroll to bottom
				</Button>
			)}
		</>
	);
}
