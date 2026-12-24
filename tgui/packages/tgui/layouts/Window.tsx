/**
 * @file
 * @copyright 2020 Aleksej Komarov
 * @license MIT
 */

import { useSetAtom } from 'jotai';
import {
  type ComponentProps,
  type PropsWithChildren,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useState,
} from 'react';
import { kitchenSinkAtom } from 'tgui/events/store';
import { type Box, Layout, TitleBar } from 'tgui-modern/components';
import { UI_DISABLED, UI_INTERACTIVE } from 'tgui-modern/constants';
import { globalEvents } from 'tgui-modern/events';
import { type BooleanLike, classes } from 'tgui-modern/react';
import { decodeHtmlEntities } from 'tgui-modern/string';
import { computeBoxProps } from 'tgui-modern/ui';
import { useBackend } from '../backend';
import {
  dragStartHandler,
  recallWindowGeometry,
  resizeStartHandler,
  setWindowKey,
} from '../drag';
import { suspendStart } from '../events/handlers/suspense';
import { createLogger } from '../logging';
import { mouseButtonToByond } from '../mouseButtons';

const logger = createLogger('Window');
const DEFAULT_SIZE: [number, number] = [400, 600];

type Props = Partial<{
  buttons: ReactNode;
  canClose: BooleanLike;
  height: number;
  theme: string;
  title: string;
  width: number;
}> &
  PropsWithChildren;

export function Window(props: Props) {
  const {
    canClose = true,
    theme,
    title,
    children,
    buttons,
    width,
    height,
  } = props;

  const { config, suspended, debug } = useBackend();

  const [isReadyToRender, setIsReadyToRender] = useState(false);

  const setKitchenSink = useSetAtom(kitchenSinkAtom);

  // We need to set the window to be invisible before we can set its geometry
  // Otherwise, we get a flicker effect when the window is first rendered
  useLayoutEffect(() => {
    Byond.winset(Byond.windowId, {
      'is-visible': false,
    });
    setIsReadyToRender(true);
  }, []);

  const { scale } = config?.window || false;

  useEffect(() => {
    if (!suspended && isReadyToRender) {
      Byond.winset(Byond.windowId, {
        'can-close': Boolean(canClose),
      });
    }
  }, [canClose, isReadyToRender, suspended]);

  useEffect(() => {
    let cancelled = false;

    if (!suspended && isReadyToRender) {
      const updateGeometry = async () => {
        const options = {
          ...config.window,
          size: DEFAULT_SIZE,
        };

        if (width && height) {
          options.size = [width, height];
        }
        if (config.window?.key) {
          setWindowKey(config.window.key);
        }
        await recallWindowGeometry(options);
        if (cancelled) {
          return;
        }
        Byond.winset(Byond.windowId, {
          'is-visible': true,
        });
        Byond.sendMessage('visible');
        globalEvents.emit('window-geometry-finished');

        logger.log('set to visible');
      };

      logger.log('mounting');
      updateGeometry();
    }
    return () => {
      cancelled = true;
      logger.log('unmounting');
    };
  }, [isReadyToRender, suspended, width, height, scale]);

  // Determine when to show dimmer
  const showDimmer =
    config.user &&
    (config.user.observer
      ? config.status < UI_DISABLED
      : config.status < UI_INTERACTIVE);

  return suspended ? null : (
    <Layout className="window" theme={theme}>
      <TitleBar
        title={title || decodeHtmlEntities(config.title)}
        status={config.status}
        devMode={() => setKitchenSink((prev) => !prev)}
        canClose={!!canClose}
        onClose={suspendStart}
        onDragStart={dragStartHandler}
      >
        {buttons}
      </TitleBar>
      <Layout.Content
        className={classes(
          showDimmer && 'dimmed',
          debug.debugLayout && 'debug-layout',
        )}
      >
        {!suspended && children}
      </Layout.Content>
      <div
        className="resize-handler x"
        onMouseDown={resizeStartHandler(1, 0) as any}
      />
      <div
        className="resize-handler y"
        onMouseDown={resizeStartHandler(0, 1) as any}
      />
      <div
        className="resize-handler both"
        onMouseDown={resizeStartHandler(1, 1) as any}
      />
    </Layout>
  );
}

type ContentProps = Partial<{
  className: string;
  fitted: boolean;
  vertical: boolean;
}> &
  ComponentProps<typeof Box> &
  PropsWithChildren;

function WindowContent(props: ContentProps) {
  const { className, children, fitted, ...rest } = props;

  function dragStartIfAltHeld(event: React.MouseEvent<HTMLDivElement>): void {
    if (event.altKey && !mouseButtonToByond(event.button)) {
      dragStartHandler(event);
    }
  }

  return (
    <div
      className={classes('window-content', className)}
      onMouseDown={dragStartIfAltHeld}
      {...computeBoxProps(rest)}
    >
      {fitted ? children : <div className="window-padding">{children}</div>}
    </div>
  );
}

Window.Content = WindowContent;
