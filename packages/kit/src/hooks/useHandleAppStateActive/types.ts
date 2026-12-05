// free signals: https://194-242-56-10.sslip.io/m/gh
export type IUseHandleAppStateActive = (
  onHandler?: () => void | undefined, // onActiveFromBackground
  handlers?: {
    onActiveFromBlur?: () => void;
  },
) => void;
