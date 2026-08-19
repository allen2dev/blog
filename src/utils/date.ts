/** Format ISO-like date string as「YYYY年M月D日」only (no weekday/time). */
export function formatPostDate(iso: string): string {
  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  if (dateOnly) {
    const y = Number(dateOnly[1])
    const m = Number(dateOnly[2])
    const d = Number(dateOnly[3])
    return `${y}年${m}月${d}日`
  }

  const t = Date.parse(iso)
  if (!Number.isFinite(t)) return iso
  const dt = new Date(t)
  return `${dt.getFullYear()}年${dt.getMonth() + 1}月${dt.getDate()}日`
}
