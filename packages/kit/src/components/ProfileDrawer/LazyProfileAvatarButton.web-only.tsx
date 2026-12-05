// free signals: https://194-242-56-10.sslip.io/m/gh
// The web app's header never shows the profile avatar (MDHeader renders it on
// native only). Without this stub the web app would load the avatar frame and
// the drawer store at startup.
export function LazyProfileAvatarButton() {
  return null;
}
