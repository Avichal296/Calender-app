import { motion, AnimatePresence } from 'framer-motion'
import { MONTH_THEMES, MONTH_NAMES } from '../lib/calendarUtils'

export default function HeroImage({ month, year }) {
  const theme = MONTH_THEMES[month]
  const monthName = MONTH_NAMES[month]

  return (
    <div style={{ position: 'relative', height: 190, overflow: 'hidden' }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={`${year}-${month}`}
          style={{
            position: 'absolute', inset: 0,
            background: theme.gradient,
            display: 'flex', flexDirection: 'column',
            justifyContent: 'space-between',
            padding: '20px 24px 18px',
          }}
          initial={{ opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.45, ease: 'easeInOut' }}
        >
          {/* Decorative circles */}
          <div style={{
            position: 'absolute', width: 280, height: 280, borderRadius: '50%',
            background: 'rgba(255,255,255,.08)', top: -80, right: -60, pointerEvents: 'none'
          }} />
          <div style={{
            position: 'absolute', width: 160, height: 160, borderRadius: '50%',
            background: 'rgba(255,255,255,.06)', bottom: -50, left: -30, pointerEvents: 'none'
          }} />
          {/* Noise */}
          <div style={{
            position: 'absolute', inset: 0, opacity: .15, pointerEvents: 'none',
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='4'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
            backgroundSize: '180px',
          }} />

          {/* Top row */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative' }}>
            <span style={{ fontFamily: "'DM Sans',sans-serif", fontSize: 11, fontWeight: 600, color: 'rgba(255,255,255,.75)', letterSpacing: 3, textTransform: 'uppercase' }}>
              {year}
            </span>
            <span style={{ fontSize: 22, opacity: .75 }}>{theme.icon}</span>
          </div>

          {/* Bottom */}
          <div style={{ position: 'relative' }}>
            <motion.h1
              key={`h-${year}-${month}`}
              style={{ fontFamily: "'Playfair Display',serif", fontWeight: 900, color: '#fff', lineHeight: 1, fontSize: 'clamp(1.8rem,7vw,3rem)' }}
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: .15, duration: .35 }}
            >
              {monthName}
            </motion.h1>
            <motion.p
              key={`q-${year}-${month}`}
              style={{ fontFamily: "'Caveat',cursive", color: 'rgba(255,255,255,.7)', fontSize: 15, marginTop: 4 }}
              initial={{ y: 10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: .25, duration: .35 }}
            >
              {theme.quote}
            </motion.p>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
