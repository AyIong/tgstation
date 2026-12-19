import { Box } from 'tgui-modern/components';
import { clamp01 } from 'tgui-modern/math';

export const Loader = (props) => {
  const { value } = props;

  return (
    <div className="AlertModal__Loader">
      <Box
        className="AlertModal__LoaderProgress"
        style={{ width: `${clamp01(value) * 100}%` }}
      />
    </div>
  );
};
