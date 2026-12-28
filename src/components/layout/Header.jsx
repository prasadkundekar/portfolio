import { Link, useLocation } from 'react-router'
import { ArrowLeft, ArrowUpRight, Search } from 'lucide-react'
import { site, nav, contactLinks } from '../../data/site'
import useActiveSection from '../../hooks/useActiveSection'
import ScrollProgress from '../ui/ScrollProgress'

const navLinkBase = 'min-h-11 items-center gap-1.5 whitespace-nowrap font-semibold transition-colors hover:text-lime'
const navLink = `inline-flex ${navLinkBase} text-[12px] leading-[18px] lg:text-[13px]`

export default function Header({ onOpenPalette }) {
  const { pathname } = useLocation()
  const home = pathname === '/'
  const active = useActiveSection(nav.map((n) => n.id), home)

  return (
    <header className="on-dark sticky top-0 z-20 border-b border-divider-dark bg-charcoal text-ivory">
      <div className="gutter flex flex-wrap items-center justify-between gap-x-6 py-2.5 lg:py-5">
        <Link
          to="/"
          aria-label={`${site.initials} ${site.name}, home`}
          className="inline-flex min-h-11 items-center text-[25px] font-semibold leading-[34px] text-ivory transition-colors hover:text-lime"
        >
          {site.initials}
        </Link>

        {home ? (
          <>
            <nav aria-label="Main" className="order-last w-full lg:order-none lg:w-auto">
              <ul className="flex flex-wrap items-center justify-between gap-x-3 lg:gap-x-[30px]">
                {nav.map(({ id, label }) => (
                  <li key={id}>
                    <Link
                      to={`/#${id}`}
                      aria-current={active === id ? 'location' : undefined}
                      className={`${navLink} ${active === id ? 'text-lime' : 'text-ivory'}`}
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="flex items-center gap-3 lg:gap-4">
              <span className="font-mono text-[10px] uppercase leading-[14px] text-muted-dark lg:hidden">
                Portfolio / Index
              </span>
              {onOpenPalette && (
                <button
                  type="button"
                  onClick={onOpenPalette}
                  className="inline-flex min-h-9 min-w-9 cursor-pointer items-center justify-center gap-2 rounded-[3px] border border-divider-dark px-2 font-mono text-[10px] uppercase tracking-[0.6px] text-muted-dark transition-colors hover:border-lime hover:text-lime lg:px-2.5"
                >
                  <Search size={13} aria-hidden="true" />
                  <span className="sr-only lg:not-sr-only">Index</span>
                  <kbd className="hidden text-[10px] text-ivory/70 lg:inline">⌘K</kbd>
                  <span className="sr-only"> — open quick navigation</span>
                </button>
              )}
              {contactLinks.length > 0 && (
                <Link to="/#contact" className={`${navLinkBase} hidden text-[12px] uppercase leading-[16px] text-lime lg:inline-flex`}>
                  Let’s talk <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
              )}
            </div>
          </>
        ) : (
          <div className="flex items-center gap-4">
            {onOpenPalette && (
              <button
                type="button"
                onClick={onOpenPalette}
                className="inline-flex min-h-9 min-w-9 cursor-pointer items-center justify-center gap-2 rounded-[3px] border border-divider-dark px-2 font-mono text-[10px] uppercase tracking-[0.6px] text-muted-dark transition-colors hover:border-lime hover:text-lime sm:px-2.5"
              >
                <Search size={13} aria-hidden="true" />
                <span className="sr-only sm:not-sr-only">Index</span>
                <span className="sr-only"> — open quick navigation</span>
              </button>
            )}
            <Link to="/#work" className={`${navLinkBase} inline-flex text-[14px] leading-[20px] text-lime`}>
              <ArrowLeft size={16} aria-hidden="true" />
              Selected work
            </Link>
          </div>
        )}
      </div>
      <ScrollProgress />
    </header>
  )
}
