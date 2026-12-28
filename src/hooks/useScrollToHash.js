import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router'
export default function useScrollToHash() {
  const { pathname, hash, key } = useLocation()
  const first = useRef(key)
  useEffect(() => {
    const target = hash && document.getElementById(hash.slice(1))
    if (target) { target.scrollIntoView(); target.focus({ preventScroll: true }) }
    else if (key !== first.current) { window.scrollTo(0, 0); document.getElementById('main').focus({ preventScroll: true }) }
  }, [pathname, hash, key])
}
