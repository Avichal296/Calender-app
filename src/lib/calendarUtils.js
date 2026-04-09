import {
  startOfMonth, endOfMonth, eachDayOfInterval,
  getDay, format, isSameDay, isWithinInterval,
  addMonths, subMonths, isToday, isBefore,
  differenceInCalendarDays
} from 'date-fns'

export function buildCalendarDays(year, month, selStart, selEnd) {
  const first = new Date(year, month, 1)
  const last = endOfMonth(first)
  const days = eachDayOfInterval({ start: first, end: last })
  const leadingCount = getDay(first)
  const trailingCount = (7 - ((leadingCount + days.length) % 7)) % 7

  const lo = selStart && selEnd ? (isBefore(selStart, selEnd) ? selStart : selEnd) : selStart
  const hi = selStart && selEnd ? (!isBefore(selEnd, selStart) ? selEnd : selStart) : null

  const daysMeta = days.map((date) => {
    const isStart = !!selStart && isSameDay(date, selStart)
    const isEnd = !!selEnd && isSameDay(date, selEnd)
    const inRange = !!(lo && hi && isWithinInterval(date, { start: lo, end: hi }) && !isStart && !isEnd)
    const isRangeLeft = !!(lo && hi && isSameDay(date, lo))
    const isRangeRight = !!(lo && hi && isSameDay(date, hi))

    return {
      date,
      dayOfMonth: date.getDate(),
      isToday: isToday(date),
      isSunday: getDay(date) === 0,
      isSaturday: getDay(date) === 6,
      isStart,
      isEnd,
      inRange,
      isRangeLeft,
      isRangeRight,
      isSingle: !!(selStart && !selEnd && isSameDay(date, selStart)),
    }
  })

  return {
    leading: Array(leadingCount).fill(null),
    days: daysMeta,
    trailing: Array(trailingCount).fill(null),
  }
}

export const MONTH_NAMES = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December'
]

export const MONTH_THEMES = [
  { gradient: 'linear-gradient(135deg,#818cf8,#6366f1,#4f46e5)', icon: '❄️', quote: 'A new year begins with quiet wonder' },
  { gradient: 'linear-gradient(135deg,#f472b6,#ec4899,#db2777)', icon: '💝', quote: 'Love is in every detail' },
  { gradient: 'linear-gradient(135deg,#4ade80,#22c55e,#16a34a)', icon: '🌸', quote: 'Watch the world bloom again' },
  { gradient: 'linear-gradient(135deg,#a78bfa,#8b5cf6,#7c3aed)', icon: '🌷', quote: 'April showers bring May flowers' },
  { gradient: 'linear-gradient(135deg,#34d399,#10b981,#059669)', icon: '🌿', quote: 'Everything comes alive in May' },
  { gradient: 'linear-gradient(135deg,#fbbf24,#f59e0b,#d97706)', icon: '☀️', quote: 'Longer days, brighter ways' },
  { gradient: 'linear-gradient(135deg,#fb7185,#f43f5e,#e11d48)', icon: '🌴', quote: 'Summer at its golden peak' },
  { gradient: 'linear-gradient(135deg,#38bdf8,#0ea5e9,#0284c7)', icon: '🌊', quote: 'Catch the last waves of warmth' },
  { gradient: 'linear-gradient(135deg,#fb923c,#f97316,#ea580c)', icon: '🍂', quote: 'Harvest time and amber light' },
  { gradient: 'linear-gradient(135deg,#f97316,#ea580c,#c2410c)', icon: '🎃', quote: 'Pumpkins, leaves, and cozy nights' },
  { gradient: 'linear-gradient(135deg,#64748b,#475569,#334155)', icon: '🍁', quote: 'Gratitude fills the falling leaves' },
  { gradient: 'linear-gradient(135deg,#60a5fa,#3b82f6,#1d4ed8)', icon: '🎄', quote: 'Magic is in the winter air' },
]

export function formatFull(date) {
  return format(date, 'MMMM d, yyyy')
}
export function formatShort(date) {
  return format(date, 'MMM d')
}
export function getDayCount(a, b) {
  return Math.abs(differenceInCalendarDays(a, b)) + 1
}
export function getNextMonth(date) { return addMonths(date, 1) }
export function getPrevMonth(date) { return subMonths(date, 1) }
export function storageKey(year, month) { return `wall-cal-${year}-${month}` }
