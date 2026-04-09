import { useState, useCallback, useEffect } from 'react'
import { isSameDay, isBefore } from 'date-fns'
import { getNextMonth, getPrevMonth, storageKey } from '../lib/calendarUtils'

export default function useCalendar() {
  const [currentDate, setCurrentDate] = useState(() => {
    const d = new Date()
    d.setDate(1)
    return d
  })
  const [selStart, setSelStart] = useState(null)
  const [selEnd, setSelEnd] = useState(null)
  const [notes, setNotes] = useState('')
  const [notesReady, setNotesReady] = useState(false)

  const year = currentDate.getFullYear()
  const month = currentDate.getMonth()

  useEffect(() => {
    try {
      const saved = localStorage.getItem(storageKey(year, month)) || ''
      setNotes(saved)
    } catch {
      setNotes('')
    }
    setNotesReady(true)
  }, [year, month])

  const saveNotes = useCallback((value) => {
    setNotes(value)
    try { localStorage.setItem(storageKey(year, month), value) } catch {}
  }, [year, month])

  const handleDayClick = useCallback((date) => {
    setSelStart(prev => {
      if (!prev || selEnd) {
        setSelEnd(null)
        return date
      }
      if (isSameDay(date, prev)) {
        setSelEnd(null)
        return null
      }
      if (isBefore(date, prev)) {
        setSelEnd(prev)
        return date
      }
      setSelEnd(date)
      return prev
    })
  }, [selEnd])

  const clearSelection = useCallback(() => {
    setSelStart(null)
    setSelEnd(null)
  }, [])

  const goNext = useCallback(() => {
    setCurrentDate(d => getNextMonth(d))
  }, [])

  const goPrev = useCallback(() => {
    setCurrentDate(d => getPrevMonth(d))
  }, [])

  return {
    currentDate, year, month,
    selStart, selEnd,
    notes, notesReady, saveNotes,
    handleDayClick, clearSelection,
    goNext, goPrev,
  }
}
