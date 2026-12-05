// free signals: https://194-242-56-10.sslip.io/m/gh
/* eslint-disable */

const icons = new Proxy(
  {},
  {
    get: function () {
      return () => null;
    },
  },
);
export type IKeyOfIcons = keyof typeof icons;
export default icons;
