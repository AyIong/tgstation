import { Button } from 'tgui-modern/components';

let url: string | null = null;

setInterval(() => {
  Byond.winget('', 'url').then((currentUrl) => {
    // Sometimes, for whatever reason, BYOND will give an IP with a :0 port.
    if (currentUrl && !currentUrl.match(/:0$/)) {
      url = currentUrl;
    }
  });
}, 5000);

export function ReconnectButton() {
  if (!url) {
    return null;
  }

  return (
    <>
      <Button
        color="white"
        onClick={() => {
          Byond.command('.reconnect');
        }}
      >
        Переподключиться
      </Button>
      <Button
        color="white"
        startIcon="power-off"
        tooltip="Перезапустить игру"
        onClick={() => {
          location.href = `byond://${url}`;
          Byond.command('.quit');
        }}
        tooltipPosition="bottom"
        tooltipAlign="end"
      />
    </>
  );
}
