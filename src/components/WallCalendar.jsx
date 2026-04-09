import { motion } from 'framer-motion'
import useCalendar from '../hooks/useCalendar'
import HeroImage from './HeroImage'
import SpiralBinding from './SpiralBinding'
import CalendarGrid from './CalendarGrid'
import NotesPanel from './NotesPanel'

export default function WallCalendar() {
  const {
    year, month,
    selStart, selEnd,
    notes, notesReady, saveNotes,
    handleDayClick, clearSelection,
    goNext, goPrev,
  } = useCalendar()

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', padding: '24px 16px 40px' }}>
      <motion.div
        initial={{ opacity: 0, y: 24, scale: .98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: .5, ease: [.2, 0, 0, 1] }}
        style={{ width: '100%', maxWidth: 860 }}
      >
        {/* Main card */}
        <div style={{
          background: '#fdf9f3',
          borderRadius: 20,
          overflow: 'hidden',
          boxShadow: [
            '0 1px 0 rgba(255,255,255,.8)',
            '0 4px 8px rgba(26,18,8,.06)',
            '0 16px 48px rgba(26,18,8,.14)',
            '0 32px 80px rgba(26,18,8,.08)',
            'inset 0 0 0 1px rgba(255,255,255,.3)',
          ].join(', '),
        }}>
          {/* Hero */}
          <HeroImage month={month} year={year} />

          {/* Spiral */}
          <SpiralBinding count={24} />

          {/* Body: responsive flex */}
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {/* On wider screens, side by side */}
            <style>{`
              @media(min-width:600px){
                .cal-body { flex-direction: row !important; }
                .cal-notes { width: 272px !important; border-top: none !important; border-left: 1px solid #e0d8cc !important; }
              }
            `}</style>
            <div className="cal-body" style={{ display: 'flex', flexDirection: 'column' }}>
              {/* Grid */}
              <div style={{ flex: 1 }}>
                <CalendarGrid
                  year={year}
                  month={month}
                  selStart={selStart}
                  selEnd={selEnd}
                  onDayClick={handleDayClick}
                  onNext={goNext}
                  onPrev={goPrev}
                  onClear={clearSelection}
                />
              </div>

              {/* Notes */}
              <div className="cal-notes" style={{ minHeight: 300 }}>
                {notesReady && (
                  <NotesPanel
                    month={month}
                    year={year}
                    selStart={selStart}
                    selEnd={selEnd}
                    notes={notes}
                    onSave={saveNotes}
                  />
                )}
              </div>
            </div>
          </div>

          {/* Tape strips */}
          <div style={{ display: 'flex', justifyContent: 'space-around', padding: '0 80px', background: '#fdf9f3' }}>
            {['-2deg', '1.5deg'].map((rot, i) => (
              <div key={i} style={{
                width: 52, height: 14,
                background: 'rgba(255,243,200,.85)',
                borderRadius: 2,
                transform: `translateY(-7px) rotate(${rot})`,
                boxShadow: '0 1px 3px rgba(0,0,0,.1)',
              }} />
            ))}
          </div>
        </div>

        {/* Caption */}
        <p style={{
          textAlign: 'center', marginTop: 12,
          fontFamily: "'Caveat',cursive", fontSize: 14, color: '#b0a898',
        }}>
          Click a date to select · Click again to set end date · Notes auto-save ✦
        </p>
      </motion.div>
    </div>
  )
}
