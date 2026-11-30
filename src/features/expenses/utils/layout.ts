/** Approximate row heights used to reserve results space and reduce CLS. */
export const TABLE_HEADER_HEIGHT_PX = 40;
/** Fits small IconButtons (≈34px) plus Table size="small" cell padding. */
export const TABLE_ROW_HEIGHT_PX = 48;
/**
 * Two text lines + status/actions row, including vertical padding.
 * Items use a fixed height so list rows stay consistent.
 */
export const MOBILE_LIST_ITEM_HEIGHT_PX = 120;
export const PAGINATION_HEIGHT_PX = 64;

/** Height for the visible row count (at least one slot for empty/loading). */
export function getResultsHeightPx(
  rowCount: number,
  isMobile: boolean
): number {
  const rows = Math.max(rowCount, 1);

  if (isMobile) {
    return rows * MOBILE_LIST_ITEM_HEIGHT_PX;
  }

  return TABLE_HEADER_HEIGHT_PX + rows * TABLE_ROW_HEIGHT_PX;
}
