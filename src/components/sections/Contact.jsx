import { useState } from 'react'
import { ArrowUpRight, Check, Copy } from 'lucide-react'
import { contactLinks } from '../../data/site'
import SectionLabel from '../ui/SectionLabel'
import Reveal from '../ui/Reveal'

export default function Contact() {
  const [copiedKey, setCopiedKey] = useState(null)

  if (!contactLinks.length) return null

  const copyEmail = async (href, key) => {
    const address = href.replace(/^mailto:/, '')
    try {
      await navigator.clipboard.writeText(address)
      setCopiedKey(key)
      window.setTimeout(() => setCopiedKey(null), 2000)
    } catch {
      window.location.href = href
    }
  }

  return (
    <section id="contact" tabIndex={-1} aria-labelledby="contact-title" className="on-dark bg-charcoal text-ivory">
      <Reveal className="gutter flex flex-col gap-10 py-[58px] md:flex-row md:items-end md:gap-12 md:py-[68px] xl:gap-[65px] xl:py-[81px]">
        <div className="flex min-w-0 flex-1 flex-col items-start gap-[14px] xl:gap-[18px]">
          <SectionLabel dark>08 / Contact</SectionLabel>
          <h2
            id="contact-title"
            className="font-display text-[54px] font-medium leading-[56px] tracking-[-3.5px] text-ivory md:text-[74px] md:leading-[74px] md:tracking-[-5px] xl:text-[111px] xl:leading-[110px] xl:tracking-[-8px]"
          >
            Let’s talk.
          </h2>
          <p className="text-[15px] leading-[24px] text-[#aaaea9] xl:text-[17px] xl:leading-[27px]">
            Have a project or role in mind? I’d like to hear about it.
          </p>
        </div>

        <ul className="flex w-full flex-col gap-[3px] md:w-[340px] md:shrink-0 lg:w-[390px] xl:w-[420px]">
          {contactLinks.map(({ key, label, href, display, external }) => {
            const isEmail = key === 'email' && href.startsWith('mailto:')
            const isCopied = copiedKey === key
            return (
              <li key={key} className="flex items-center gap-2 border-t border-[#45484a]">
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noreferrer' } : {})}
                  className="group flex min-h-[46px] min-w-0 flex-1 items-center justify-between gap-3 py-[11px] transition-colors hover:text-lime"
                >
                  <span className="shrink-0 text-[15px] font-semibold leading-[22px] text-ivory transition-colors group-hover:text-lime">
                    {label}
                  </span>
                  <span className="inline-flex min-w-0 items-center gap-1.5 text-[12px] font-semibold leading-[20px] text-[#c7cbc5] transition-colors group-hover:text-lime">
                    <span className="truncate">{display}</span>
                    <ArrowUpRight size={14} className="shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </a>
                {isEmail && (
                  <button
                    type="button"
                    onClick={() => copyEmail(href, key)}
                    aria-label={isCopied ? 'Email address copied' : 'Copy email address'}
                    title={isCopied ? 'Copied' : 'Copy email'}
                    className="inline-flex min-h-10 min-w-10 shrink-0 cursor-pointer items-center justify-center rounded-[3px] border border-divider-dark text-[#c7cbc5] transition-colors hover:border-lime hover:text-lime"
                  >
                    {isCopied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
                  </button>
                )}
              </li>
            )
          })}
        </ul>
      </Reveal>
      <span className="sr-only" aria-live="polite">
        {copiedKey ? 'Email address copied to clipboard.' : ''}
      </span>
    </section>
  )
}
