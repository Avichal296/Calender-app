import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Edit3, Check, Calendar, Trash2 } from 'lucide-react'
import { MONTH_NAMES, formatFull, formatShort, getDayCount } from '../lib/calendarUtils'
import { isBefore } from 'date-fns'

export default function NotesPanel({ month, year, selStart, selEnd, notes, onSave }) {
  const [local, setLocal] = useState(notes)
  const [saved, setSaved] = useState(false)
  const timer = useRef(null)

  useEffect(() => { setLocal(notes) }, [notes])

  const monthName = MONTH_NAMES[month]

  const lo = selStart && selEnd ? (isBefore(selStart, selEnd) ? selStart : selEnd) : null
  const hi = selStart && selEnd ? (!isBefore(selEnd, selStart) ? selEnd : selStart) : null
  const dayCount = lo && hi ? getDayCount(lo, hi) : null

  const handleChange = (e) => {
    setLocal(e.target.value)
    setSaved(false)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => {
      onSave(e.target.value)
      setSaved(true)
      setTimeout(() => setSaved(false), 2000)
    }, 600)
  }

  const handleClear = () => { setLocal(''); onSave('') }

  const lineCount = local.split('\n').filter(l => l.trim()).length

  return (
    <div style={{
      display: 'flex', flexDirection: 'column', gap: 12,
      padding: '18px 20px', background: '#faf6ef',
      borderTop: '1px solid #e0d8cc', minHeight: 300,
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
          <Edit3 size={13} color="#9b8e7a" />
          <span style={{ fontSize: 11, fontWeight: 600, color: '#4a3f2f', textTransform: 'uppercase', letterSpacing: '.08em' }}>Notes</span>
          <span style={{ fontSize: 10, background: '#f0e8dc', color: '#9b8e7a', padding: '2px 8px', borderRadius: 20, fontWeight: 600 }}>
            {monthName.slice(0, 3)} '{String(year).slice(2)}
          </span>
        </div>
        <AnimatePresence>
          {saved && (
            <motion.div
              initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: .8 }}
              style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 11, color: '#16a34a' }}
            >
              <Check size={11} /> saved
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Range card */}
      <AnimatePresence>
        {selStart && (
          <motion.div
            key={`${selStart?.getTime()}-${selEnd?.getTime()}`}
            initial={{ opacity: 0, y: -8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            style={{ overflow: 'hidden' }}
          >
            <div style={{ background: '#eff6ff', border: '1px solid #bfdbfe', borderRadius: 10, padding: '10px 12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 5, marginBottom: 4 }}>
                <Calendar size={10} color="#3b82f6" />
                <span style={{ fontSize: 9, fontWeight: 700, color: '#3b82f6', textTransform: 'uppercase', letterSpacing: '.1em' }}>
                  {lo && hi ? 'Date Range' : 'Start Date'}
                </span>
              </div>
              {selStart && !selEnd && (
                <p style={{ fontFamily: "'Caveat',cursive", fontSize: 16, color: '#1e40af' }}>
                  {formatFull(selStart)}
                </p>
              )}
              {lo && hi && (
                <>
                  <p style={{ fontFamily: "'Caveat',cursive", fontSize: 16, color: '#1e40af' }}>
                    {formatShort(lo)} → {formatShort(hi)}
                  </p>
                  <p style={{ fontSize: 11, color: '#60a5fa', marginTop: 2 }}>
                    {dayCount} days · {dayCount - 1} night{dayCount - 1 !== 1 ? 's' : ''}
                  </p>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Notebook textarea */}
      <div style={{ flex: 1, position: 'relative', minHeight: 160 }}>
        {/* Red margin line */}
        <div style={{ position: 'absolute', left: 30, top: 0, bottom: 0, width: 1, background: '#fca5a5', opacity: .5, pointerEvents: 'none', zIndex: 1 }} />
        <textarea
          value={local}
          onChange={handleChange}
          placeholder={`Write your ${monthName} notes…\n\nIdeas, reminders, plans ✦`}
          style={{
            width: '100%', height: '100%', minHeight: 160,
            resize: 'none', outline: 'none', border: 'none',
            background: 'transparent',
            fontFamily: "'Caveat',cursive", fontSize: 18, color: '#1a1208',
            paddingLeft: 38, paddingRight: 4, paddingTop: 4, paddingBottom: 16,
            lineHeight: '28px', caretColor: '#c2410c',
            backgroundImage: 'repeating-linear-gradient(transparent,transparent 27px,#e8dfd2 27px,#e8dfd2 28px)',
            backgroundPosition: '0 29px',
          }}
        />
      </div>

      {/* Footer */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: 8, borderTop: '1px solid #e0d8cc' }}>
        <span style={{ fontSize: 11, color: '#c4b8a8' }}>
          {local.length === 0 ? 'Empty' : `${lineCount} line${lineCount !== 1 ? 's' : ''}`}
        </span>
        {local.length > 0 && (
          <button onClick={handleClear} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 3, fontSize: 11, color: '#9b8e7a' }}
            onMouseEnter={e => e.currentTarget.style.color = '#ef4444'}
            onMouseLeave={e => e.currentTarget.style.color = '#9b8e7a'}
          >
            <Trash2 size={11} /> clear
          </button>
        )}
      </div>
    </div>
  )
}
