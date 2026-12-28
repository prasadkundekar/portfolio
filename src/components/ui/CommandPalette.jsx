import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { ArrowUpRight, Check, Copy, CornerDownLeft, Search, X } from 'lucide-react'
import { contactLinks, links, site } from '../../data/site'
import { projects } from '../../data/projects'

export default function CommandPalette({ open, onClose }) {
  const navigate = useNavigate()
  const inputRef = useRef(null)
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [copied, setCopied] = useState(false)

  const commands = useMemo(() => {
    const emailAddress = links.email?.replace(/^mailto:/, '')
    const items = [
      { id: 'sec-home', group: 'Navigate', label: 'Home', hint: 'Top', action: () => navigate('/#home') },
      { id: 'sec-work', group: 'Navigate', label: 'Selected work', hint: '#work', action: () => navigate('/#work') },
      { id: 'sec-more', group: 'Navigate', label: 'Additional builds', hint: '#more-projects', action: () => navigate('/#more-projects') },
      { id: 'sec-about', group: 'Navigate', label: 'About', hint: '#about', action: () => navigate('/#about') },
      { id: 'sec-experience', group: 'Navigate', label: 'Experience', hint: 'C-DAC', action: () => navigate('/#experience') },
      { id: 'sec-skills', group: 'Navigate', label: 'Skills', hint: 'Toolkit', action: () => navigate('/#skills') },
      { id: 'sec-education', group: 'Navigate', label: 'Education', hint: 'VIIT Pune', action: () => navigate('/#education') },
      { id: 'sec-certifications', group: 'Navigate', label: 'Certifications', hint: 'Credentials', action: () => navigate('/#certifications') },
      { id: 'sec-achievements', group: 'Navigate', label: 'Achievements', hint: 'Copyright & paper', action: () => navigate('/#achievements') },
      { id: 'sec-contact', group: 'Navigate', label: 'Contact', hint: '#contact', action: () => navigate('/#contact') },
      ...projects.map((p) => ({
        id: `proj-${p.slug}`,
        group: 'Projects',
        label: p.name,
        hint: p.status ?? `Case study ${p.index}`,
        action: () => navigate(`/projects/${p.slug}`),
      })),
    ]
    if (emailAddress) {
      items.push({
        id: 'copy-email',
        group: 'Actions',
        label: copied ? 'Email copied' : 'Copy email address',
        hint: emailAddress,
        icon: copied ? Check : Copy,
        keepOpen: true,
        action: async () => {
          try {
            await navigator.clipboard.writeText(emailAddress)
            setCopied(true)
            window.setTimeout(() => setCopied(false), 2000)
          } catch {
            window.location.href = links.email
          }
        },
      })
    }
    for (const c of contactLinks) {
      items.push({
        id: `link-${c.key}`,
        group: 'Links',
        label: c.label,
        hint: c.display,
        icon: ArrowUpRight,
        action: () => {
          if (c.external) window.open(c.href, '_blank', 'noopener,noreferrer')
          else window.location.href = c.href
        },
      })
    }
    return items
  }, [navigate, copied])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return commands
    return commands.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        item.hint.toLowerCase().includes(q)
    )
  }, [commands, query])

  useEffect(() => {
    if (!open) {
      setQuery('')
      setActiveIndex(0)
      return
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timer = window.setTimeout(() => inputRef.current?.focus(), 0)
    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  useEffect(() => {
    setActiveIndex(0)
  }, [query])

  if (!open) return null

  const runItem = (item) => {
    if (!item) return
    item.action()
    if (!item.keepOpen) onClose()
  }

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
    } else if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0))
    } else if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0))
    } else if (event.key === 'Enter' && filtered[activeIndex]) {
      event.preventDefault()
      runItem(filtered[activeIndex])
    }
  }

  return (
    <div
      className="on-dark fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-[12vh] backdrop-blur-[2px]"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
      onKeyDown={handleKeyDown}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${site.initials} Index — quick navigation`}
        className="palette-enter w-full max-w-[560px] overflow-hidden rounded-[4px] border border-divider-dark bg-charcoal text-ivory shadow-2xl"
      >
        <div className="flex items-center gap-3 border-b border-divider-dark px-4 py-3">
          <Search size={16} className="shrink-0 text-lime" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to a section, project, or link…"
            aria-label="Search portfolio commands"
            className="w-full bg-transparent text-[15px] text-ivory placeholder:text-muted-dark focus-visible:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-[3px] text-muted-dark transition-colors hover:bg-panel-dark hover:text-ivory"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="max-h-[360px] overflow-y-auto p-2" role="listbox" aria-label="Quick navigation commands">
          {filtered.length === 0 ? (
            <p className="px-3 py-8 text-center font-mono text-xs text-muted-dark">
              No matching sections or projects.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const Icon = item.icon ?? CornerDownLeft
              const isActive = idx === activeIndex
              return (
                <button
                  key={item.id}
                  type="button"
                  role="option"
                  aria-selected={isActive}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => runItem(item)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-3 rounded-[3px] px-3 py-2.5 text-left transition-colors ${
                    isActive ? 'bg-panel-dark text-lime' : 'text-ivory hover:bg-panel-dark'
                  }`}
                >
                  <span className="flex min-w-0 items-center gap-3">
                    <span className="w-[68px] shrink-0 font-mono text-[10px] uppercase tracking-[0.6px] text-muted-dark">
                      {item.group}
                    </span>
                    <span className="truncate text-[14px] font-semibold">{item.label}</span>
                  </span>
                  <span className="flex shrink-0 items-center gap-2 font-mono text-[11px] text-muted-dark">
                    <span className="hidden sm:inline">{item.hint}</span>
                    <Icon size={13} aria-hidden="true" />
                  </span>
                </button>
              )
            })
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-divider-dark px-4 py-2 font-mono text-[10px] uppercase tracking-[0.6px] text-muted-dark">
          <span>{`${site.initials} / Index`}</span>
          <span>↑↓ Navigate · Enter Open · Esc Close</span>
        </div>
      </div>
    </div>
  )
}

