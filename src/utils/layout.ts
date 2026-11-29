/** Fixed heights used to reserve a full page of rows and keep pagination stable. */
export const TABLE_HEADER_HEIGHT_PX = 40;
/** Fits small IconButtons (≈34px) plus Table size="small" cell padding. */
export const TABLE_ROW_HEIGHT_PX = 48;
/**
 * Two text lines + status/actions row, including vertical padding (py: 2).
 * Items use a fixed height so the list cannot grow past the reserved page.
 */
export const MOBILE_LIST_ITEM_HEIGHT_PX = 120;
export const PAGINATION_HEIGHT_PX = 64;

export function getResultsHeightPx(
  pageSize: number,
  isMobile: boolean
): number {
  if (isMobile) {
    return pageSize * MOBILE_LIST_ITEM_HEIGHT_PX;
  }

  return TABLE_HEADER_HEIGHT_PX + pageSize * TABLE_ROW_HEIGHT_PX;
}
