// ─── useScrollSpy ─────────────────────────────────────────────────────────────
// Returns the id of whichever section is currently visible in the viewport.
import { useState, useEffect, useRef } from 'react'

export function useScrollSpy(ids, offset = 100) {
  const [active, setActive] = useState('')

  useEffect(() => {
    const handler = () => {
      const y = window.scrollY + offset
      let current = ''
      for (const id of ids) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= y) current = id
      }
      setActive(current)
    }
    window.addEventListener('scroll', handler, { passive: true })
    handler()
    return () => window.removeEventListener('scroll', handler)
  }, [ids, offset])

  return active
}

// ─── useInView ────────────────────────────────────────────────────────────────
// Thin wrapper around IntersectionObserver that returns [ref, inView].
export function useInView(options = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setInView(true)
        if (options.once !== false) observer.disconnect()
      }
    }, {
      threshold:  options.threshold  ?? 0.12,
      rootMargin: options.rootMargin ?? '0px 0px -40px 0px',
    })

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return [ref, inView]
}

// ─── useLocalStorage ──────────────────────────────────────────────────────────
export function useLocalStorage(key, defaultValue) {
  const [value, setValue] = useState(() => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? JSON.parse(item) : defaultValue
    } catch {
      return defaultValue
    }
  })

  const setStoredValue = (val) => {
    try {
      const next = val instanceof Function ? val(value) : val
      setValue(next)
      window.localStorage.setItem(key, JSON.stringify(next))
    } catch (e) {
      console.warn(e)
    }
  }

  return [value, setStoredValue]
}

// ─── useMediaQuery ────────────────────────────────────────────────────────────
export function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches)

  useEffect(() => {
    const mq = window.matchMedia(query)
    const handler = (e) => setMatches(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [query])

  return matches
}
