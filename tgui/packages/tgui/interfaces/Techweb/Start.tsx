import { useState } from 'react';
import { Button, Modal } from 'tgui-modern/components';

import { useBackend } from '../../backend';
import { TechwebContent } from './Content';
import { TechwebDataProvider } from './Data';
import { TechWebRoute } from './hooks';
import type { TechWebData } from './types';

export function TechwebStart(props) {
  const { act, data } = useBackend<TechWebData>();
  const { locked, stored_research } = data;
  const techwebState = useState({
    route: '',
  });

  if (locked) {
    return (
      <Modal.Inline
        width="15em"
        align="center"
        className="Techweb__LockedModal"
      >
        <div>
          <b>Console Locked</b>
        </div>
        <Button startIcon="unlock" onClick={() => act('toggleLock')}>
          Unlock
        </Button>
      </Modal.Inline>
    );
  }

  if (!stored_research) {
    return (
      <Modal.Inline
        width="25em"
        align="center"
        className="Techweb__LockedModal"
      >
        <div>
          <b>No research techweb found, please synchronize the console.</b>
        </div>
      </Modal.Inline>
    );
  }

  return (
    <TechWebRoute.Provider value={techwebState}>
      <TechwebDataProvider>
        <TechwebContent />
      </TechwebDataProvider>
    </TechWebRoute.Provider>
  );
}
