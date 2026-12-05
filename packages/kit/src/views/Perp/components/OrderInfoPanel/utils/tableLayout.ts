// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
export const PERP_DESKTOP_TABLE_ROW_PADDING_LEFT = 16;
export const PERP_DESKTOP_TABLE_ROW_PADDING_RIGHT = 16;

export const PERP_DESKTOP_ORDER_INFO_SUB_TABS_HEIGHT = 37;
export const PERP_DESKTOP_EMPTY_STATE_TOP_INSET = 40;

export const PERP_DESKTOP_TABLE_ROW_HORIZONTAL_PADDING =
  PERP_DESKTOP_TABLE_ROW_PADDING_LEFT + PERP_DESKTOP_TABLE_ROW_PADDING_RIGHT;

export function getPerpDesktopTableFixedSectionWidth(
  fixedColumnsMinWidth: number,
) {
  return fixedColumnsMinWidth + PERP_DESKTOP_TABLE_ROW_HORIZONTAL_PADDING;
}
