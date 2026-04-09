import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { buildCalendarDays, MONTH_NAMES } from '../lib/calendarUtils'

const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const dayVariants = {
  enter: (dir) => ({ x: dir === 1 ? 50 : -50, opacity: 0, rotateY: dir === 1 ? 6 : -6 }),
  center: { x: 0, opacity: 1, rotateY: 0 },
  exit: (dir) => ({ x: dir === 1 ? -50 : 50, opacity: 0, rotateY: dir === 1 ? -6 : 6 }),
}

function DayCell({ meta, onClick }) {
  const { date, dayOfMonth, isToday, isSunday, isSaturday, isStart, isEnd, inRange, isRangeLeft, isRangeRight, isSingle } = meta

  const isSelected = isStart || isEnd
  let bgColor = 'transparent'
  let textColor = '#4a3f2f'
  let borderRadius = '50%'

  if (isSelected) {
    bgColor = '#2563eb'
    textColor = '#fff'
    if (isRangeLeft && !isSingle) borderRadius = '50% 0 0 50%'
    else if (isRangeRight && !isSingle) borderRadius = '0 50% 50% 0'
  } else if (inRange) {
    bgColor = '#bfdbfe'
    textColor = '#1e40af'
    borderRadius = '0'
  }

  if (isSunday && !isSelected) textColor = '#ef4444'
  if (isSaturday && !isSelected) textColor = '#2563eb'

  return (
    <div
      onClick={() => onClick(date)}
      style={{
        height: 36, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 13, fontWeight: isToday ? 700 : 400,
        color: textColor, background: bgColor, borderRadius,
        cursor: 'pointer', position: 'relative', userSelect: 'none',
        transition: 'background .1s',
      }}
      onMouseEnter={e => { if (!isSelected && !inRange) e.currentTarget.style.background = '#f0e8dc' }}
      onMouseLeave={e => { if (!isSelected && !inRange) e.currentTarget.style.background = 'transparent' }}
    >
      {dayOfMonth}
      {isToday && !isSelected && (
        <span style={{
          position: 'absolute', bottom: 3, left: '50%', transform: 'translateX(-50%)',
          width: 3, height: 3, borderRadius: '50%', background: '#2563eb',
        }} />
      )}
    </div>
  )
}

export default function CalendarGrid({ year, month, selStart, selEnd, onDayClick, onNext, onPrev, onClear }) {
  const [dir, setDir] = useState(1)

  const handleNext = () => { setDir(1); onNext() }
  const handlePrev = () => { setDir(-1); onPrev() }

  const { leading, days, trailing } = buildCalendarDays(year, month, selStart, selEnd)
  const gridKey = `${year}-${month}`

  return (
    <div style={{ padding: '20px 20px 16px' }}>
      {/* Nav */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
        <button onClick={handlePrev} style={navBtnStyle}>
          <ChevronLeft size={16} />
        </button>
        <AnimatePresence mode="wait">
          <motion.div
            key={gridKey + 'hdr'}
            initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }}
            transition={{ duration: .2 }}
            style={{ textAlign: 'center' }}
          >
            <div style={{ fontFamily: "'Playfair Display',serif", fontWeight: 700, fontSize: '1.25rem', color: '#1a1208' }}>
              {MONTH_NAMES[month]}
            </div>
            <div style={{ fontSize: 11, color: '#9b8e7a', letterSpacing: 2, marginTop: 2 }}>{year}</div>
          </motion.div>
        </AnimatePresence>
        <button onClick={handleNext} style={navBtnStyle}>
          <ChevronRight size={16} />
        </button>
      </div>

      {/* DOW headers */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', marginBottom: 2 }}>
        {DOW.map((d, i) => (
          <div key={d} style={{
            textAlign: 'center', fontSize: 10, fontWeight: 600,
            color: i === 0 ? '#ef4444' : i === 6 ? '#2563eb' : '#9b8e7a',
            padding: '5px 0', textTransform: 'uppercase', letterSpacing: '.5px',
          }}>{d}</div>
        ))}
      </div>

      {/* Grid with flip animation */}
      <div style={{ perspective: 800 }}>
        <AnimatePresence mode="wait" custom={dir}>
          <motion.div
            key={gridKey}
            custom={dir}
            variants={dayVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: .32, ease: [.4, 0, .2, 1] }}
            style={{ display: 'grid', gridTemplateColumns: 'repeat(7,1fr)', gap: 1 }}
          >
            {leading.map((_, i) => <div key={`l${i}`} style={{ height: 36 }} />)}
            {days.map((meta, i) => (
              <DayCell key={meta.date.toISOString()} meta={meta} onClick={onDayClick} />
            ))}
            {trailing.map((_, i) => <div key={`t${i}`} style={{ height: 36 }} />)}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Hint bar */}
      <div style={{
        marginTop: 12, paddingTop: 10, borderTop: '1px solid #ede7de',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 28,
      }}>
        <span style={{
          fontFamily: "'Caveat',cursive", fontSize: 14,
          color: selStart && selEnd ? '#2563eb' : selStart ? '#2563eb' : '#c4b8a8',
        }}>
          {!selStart && 'Tap a date to begin selecting'}
          {selStart && !selEnd && 'Now tap an end date ✦'}
          {selStart && selEnd && 'Range selected ✓'}
        </span>
        {selStart && selEnd && (
          <button onClick={onClear} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 3, fontSize: 11, color: '#9b8e7a' }}
            onMouseEnter={e => e.currentTarget.style.color = '#ef4444'}
            onMouseLeave={e => e.currentTarget.style.color = '#9b8e7a'}
          >
            <X size={11} /> clear
          </button>
        )}
      </div>
    </div>
  )
}

const navBtnStyle = {
  width: 34, height: 34, borderRadius: 10,
  border: '1px solid #e0d8cc', background: '#fdf9f3',
  color: '#4a3f2f', cursor: 'pointer',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  fontSize: 18, transition: 'background .15s',
}
