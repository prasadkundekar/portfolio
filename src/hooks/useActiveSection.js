import { useEffect, useState } from 'react'
export default function useActiveSection(ids, enabled) {
  const [active, setActive] = useState(ids[0])
  const key = ids.join()
  useEffect(() => {
    if (!enabled) return
    const update = () => {
      const passed = key.split(',').filter((id) => document.getElementById(id)?.getBoundingClientRect().top <= window.innerHeight * 0.35)
      setActive(passed.at(-1) ?? key.split(',')[0])
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [key, enabled])
  return active
}
