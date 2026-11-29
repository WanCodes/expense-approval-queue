const dateTimeFormatter = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "short",
  timeStyle: "short",
});

/** Formats an ISO 8601 timestamp for display with date and time (en-GB). */
export function formatExpenseDateTime(isoTimestamp: string): string {
  const date = new Date(isoTimestamp);
  if (Number.isNaN(date.getTime())) {
    return isoTimestamp;
  }

  return dateTimeFormatter.format(date);
}
