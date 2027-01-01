/**
 * Computes human-readable tenure from a YYYY-MM start date to today.
 * Prevents hardcoding stale or inflated experience numbers.
 */
export function formatTenureFrom(startYearMonth: string): string {
  const [yStr, mStr] = startYearMonth.split("-");
  const startYear = Number(yStr);
  const startMonth = Number(mStr);
  if (!Number.isFinite(startYear) || !Number.isFinite(startMonth)) {
    return "Active";
  }

  const now = new Date();
  const totalMonths =
    (now.getFullYear() - startYear) * 12 + (now.getMonth() + 1 - startMonth);

  if (totalMonths <= 0) return "Starting soon";
  if (totalMonths < 12) {
    return `${totalMonths} ${totalMonths === 1 ? "mo" : "mos"}`;
  }

  const years = Math.floor(totalMonths / 12);
  const months = totalMonths % 12;
  if (months === 0) return `${years} ${years === 1 ? "yr" : "yrs"}`;
  return `${years}y ${months}m`;
}
