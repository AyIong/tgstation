import { Button } from 'tgui-modern/components';
import { useBackend } from '../backend';
import { Window } from '../layouts';
import { type SeedData, SeedTable, type TraitData } from './SeedTable';

type SeedExtractorData = {
  seeds: SeedData[];
  trait_db: TraitData[];
  cycle_seconds: number;
};

export const SeedExtractor = (props) => {
  const { act, data } = useBackend<SeedExtractorData>();

  return (
    <Window width={900} height={500}>
      <Window.Content scrollable>
        <SeedTable
          seeds={data.seeds}
          trait_db={data.trait_db}
          cycle_seconds={data.cycle_seconds}
          renderActions={(item) => (
            <>
              <Button
                startIcon="trash"
                color="bad"
                onClick={() => act('scrap', { item: item.key })}
              >
                Scrap
              </Button>
              <Button
                startIcon="eject"
                ml={1}
                onClick={() => act('take', { item: item.key })}
              >
                Take
              </Button>
            </>
          )}
        />
      </Window.Content>
    </Window>
  );
};
