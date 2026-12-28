import { ArrowUp } from 'lucide-react'
import { site } from '../../data/site'
export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0 })
    document.getElementById('main')?.focus({ preventScroll: true })
  }
  return (
    <footer className="on-dark border-t border-divider-dark bg-charcoal text-ivory">
      <div className="gutter flex flex-wrap items-center justify-between gap-4 py-5 lg:py-[23px]">
        <p className="font-mono text-[11px] uppercase leading-[16px] text-muted-dark">{site.initials} / {site.name}</p>
        <button type="button" onClick={scrollToTop} className="group inline-flex min-h-11 cursor-pointer items-center gap-1.5 text-[14px] font-semibold leading-[20px] text-lime underline-offset-4 transition-opacity hover:underline">Back to top <ArrowUp size={15} aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-y-0.5" /></button>
      </div>
    </footer>
  )
}
