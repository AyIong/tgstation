import { Box, Button } from 'tgui-modern/components';
import { classes } from 'tgui-modern/react';

import { useBackend } from '../../backend';
import type { DataCase } from './types';

type Data = {
  cases: DataCase[];
  current_case: number;
};

function BoardTab(props) {
  const { color, selected, onClick, children } = props;

  return (
    <Box
      onClick={onClick}
      className={classes([
        'BoardTab',
        selected ? 'BoardTab__Selected' : 'BoardTab__Perspective',
        !selected && `BoardTab__${color}`,
      ])}
    >
      <Box className={'BoardTab__Contain'}>{children}</Box>
    </Box>
  );
}

export function BoardTabs(props) {
  const { act, data } = useBackend<Data>();
  const { cases, current_case } = data;

  return (
    <Box className="BoardTabs">
      {cases?.map((item, index) => (
        <BoardTab
          selected={index + 1 === current_case}
          color={item.color}
          key={index}
          onClick={() => act('set_case', { case: index + 1 })}
        >
          <span className="BoardTab__Text">{item.name}</span>
          {current_case - 1 === index && (
            <>
              <Button
                variant="transparent"
                className="BoardTab__Button"
                startIcon={{
                  name: 'times',
                  color: 'black',
                }}
                onClick={() => act('remove_case', { case_ref: item.ref })}
              />
              <Button
                variant="transparent"
                className="BoardTab__Button"
                startIcon={{
                  name: 'pen',
                  color: 'black',
                }}
                onClick={() => act('rename_case', { case_ref: item.ref })}
              />
            </>
          )}
        </BoardTab>
      ))}
      <Button
        variant="transparent"
        startIcon="plus"
        onClick={() => act('add_case')}
      />
    </Box>
  );
}
