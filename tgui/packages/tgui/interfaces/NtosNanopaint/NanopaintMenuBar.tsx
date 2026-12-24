import { type Dispatch, type SetStateAction, useState } from 'react';
import { sendAct as act } from 'tgui/events/act';
import { MenuBar } from 'tgui-modern/components';
import type { BooleanLike } from 'tgui-modern/react';

type NanopaintMenuBarProps = {
  undoHistory: string[];
  redoHistory: string[];
  workspaceOpen: BooleanLike;
  zoom: number;
  maxZoom: number;
  minZoom: number;
  setZoom: Dispatch<SetStateAction<number>>;
};

export const NanopaintMenuBar = (props: NanopaintMenuBarProps) => {
  const {
    undoHistory,
    redoHistory,
    workspaceOpen,
    zoom,
    minZoom,
    maxZoom,
    setZoom,
  } = props;
  const [openOnHover, setOpenOnHover] = useState(false);
  const [openMenuBar, setOpenMenuBar] = useState<string | null>(null);
  // Adds the key using the value
  const getMenuItemProps = (
    value: string,
    displayText: string,
    action: () => void,
  ) => {
    return {
      key: value,
      value,
      displayText,
      onClick: (_value) => {
        setOpenOnHover(false);
        setOpenMenuBar(null);
        action();
      },
    };
  };
  const dropdownProps = {
    openOnHover,
    setOpenOnHover,
    openMenuBar,
    setOpenMenuBar,
  };
  return (
    <MenuBar>
      <MenuBar.Dropdown openWidth="22rem" display="File" {...dropdownProps}>
        <MenuBar.Item
          {...getMenuItemProps('new', 'New', () => act('newDialog'))}
        />
        <MenuBar.Item
          {...getMenuItemProps('open', 'Open', () => act('openDialog'))}
        />
        <MenuBar.Item
          {...getMenuItemProps('save', 'Save', () => act('save'))}
          disabled={!workspaceOpen}
        />
        <MenuBar.Item
          {...getMenuItemProps('saveAs', 'Save As', () => act('saveAsDialog'))}
          disabled={!workspaceOpen}
        />
      </MenuBar.Dropdown>
      <MenuBar.Dropdown
        openWidth="22rem"
        display="Edit"
        disabled={!workspaceOpen}
        {...dropdownProps}
      >
        <MenuBar.Item
          {...getMenuItemProps(
            'undo',
            `Undo${undoHistory.length > 0 ? ` ${undoHistory[0]}` : ''}`,
            () => act('spriteEditorCommand', { command: 'undo' }),
          )}
          disabled={undoHistory.length === 0}
        />
        <MenuBar.Item
          {...getMenuItemProps(
            'redo',
            `Redo${undoHistory.length > 0 ? ` ${redoHistory[0]}` : ''}`,
            () => act('spriteEditorCommand', { command: 'redo' }),
          )}
          disabled={redoHistory.length === 0}
        />
      </MenuBar.Dropdown>
      <MenuBar.Dropdown openWidth="22rem" display="View" {...dropdownProps}>
        <MenuBar.Item
          disabled={!workspaceOpen || zoom === maxZoom}
          {...getMenuItemProps('zoomIn', 'Zoom In', () => setZoom(zoom + 1))}
        />
        <MenuBar.Item
          disabled={!workspaceOpen || zoom === minZoom}
          {...getMenuItemProps('zoomOut', 'Zoom Out', () => setZoom(zoom - 1))}
        />
      </MenuBar.Dropdown>
    </MenuBar>
  );
};
