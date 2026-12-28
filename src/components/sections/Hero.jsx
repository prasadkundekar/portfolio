import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { links, site } from '../../data/site'
import orbitLg from '../../assets/orbit-lg.svg'
import orbitMd from '../../assets/orbit-md.svg'
import orbitSm from '../../assets/orbit-sm.svg'
import ScaledFrame from '../mockups/ScaledFrame'

const GRID_OFFSETS = [19, 49, 79, 109, 139, 169, 199, 229, 259, 289, 319]

function usePuneTime() {
  const format = () =>
    new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date())

  const [time, setTime] = useState('')
  useEffect(() => {
    setTime(format())
    const id = window.setInterval(() => setTime(format()), 30000)
    return () => window.clearInterval(id)
  }, [])
  return time
}

function SystemsGrid({ offset }) {
  return (
    <div
      aria-hidden="true"
      className="hero-enter hidden shrink-0 md:block md:w-[172px] lg:w-[260px] xl:w-[338px]"
      style={{ '--enter-delay': '200ms' }}
    >
      <ScaledFrame
        width={338}
        height={338}
        className="border border-divider-dark bg-panel-dark"
      >
        <div className="relative h-[338px] w-[338px] bg-panel-dark">
          {GRID_OFFSETS.map((pos) => (
            <div key={`r-${pos}`} className="absolute left-0 h-px w-[338px] bg-grid-line" style={{ top: `${pos}px` }} />
          ))}
          {GRID_OFFSETS.map((pos) => (
            <div key={`c-${pos}`} className="absolute top-0 h-[338px] w-px bg-grid-line" style={{ left: `${pos}px` }} />
          ))}
          <div
            className="absolute inset-0 transition-transform duration-300 ease-out"
            style={{ transform: `translate3d(${offset.x * 0.45}px, ${offset.y * 0.45}px, 0)` }}
          >
            <img
              src={orbitLg}
              alt=""
              className="orbit-cw absolute left-[45px] top-[45px] block max-w-none"
            />
          </div>
          <div
            className="absolute inset-0 transition-transform duration-300 ease-out"
            style={{ transform: `translate3d(${offset.x * 0.8}px, ${offset.y * 0.8}px, 0)` }}
          >
            <img
              src={orbitMd}
              alt=""
              className="orbit-ccw absolute left-[76px] top-[76px] block max-w-none"
            />
          </div>
          <div
            className="absolute inset-0 transition-transform duration-300 ease-out"
            style={{ transform: `translate3d(${offset.x * 1.15}px, ${offset.y * 1.15}px, 0)` }}
          >
            <img
              src={orbitSm}
              alt=""
              className="orbit-cw absolute left-[108px] top-[108px] block max-w-none"
            />
          </div>
          <div className="absolute left-[168px] top-[35px] h-[266px] w-px bg-crosshair" />
          <div className="absolute left-[35px] top-[168px] h-px w-[266px] bg-crosshair" />
          <div className="dot-pulse absolute left-[164px] top-[42px] size-2 bg-lime" />
          <div className="dot-pulse absolute left-[287px] top-[164px] size-2 bg-lime" style={{ animationDelay: '0.8s' }} />
          <div className="dot-pulse absolute left-[74px] top-[164px] size-2 bg-lime" style={{ animationDelay: '1.6s' }} />
          <div className="dot-pulse absolute left-[164px] top-[287px] size-2 bg-lime" style={{ animationDelay: '2.4s' }} />
          <p className="absolute left-[123px] top-[131px] whitespace-nowrap font-display text-[68px] font-medium leading-[68px] tracking-[-6px] text-lime">
            {site.initials}
          </p>
          <p className="absolute left-[14px] top-[13px] whitespace-nowrap font-mono text-[10px] leading-[14px] text-muted-dark">
            PK / PERSONAL INDEX
          </p>
          <p className="absolute left-[14px] top-[307px] whitespace-pre font-mono text-[10px] leading-[14px] text-muted-dark">
            {'18.52° N  /  73.86° E'}
          </p>
          <p className="absolute left-[274px] top-[307px] whitespace-nowrap font-mono text-[10px] leading-[14px] text-lime">
            FIG. 01
          </p>
        </div>
      </ScaledFrame>
    </div>
  )
}

export default function Hero() {
  const puneTime = usePuneTime()
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  const handlePointerMove = (event) => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    const nx = (event.clientX - rect.left) / rect.width - 0.5
    const ny = (event.clientY - rect.top) / rect.height - 0.5
    setOffset({ x: nx * 10, y: ny * 10 })
  }

  return (
    <section
      id="home"
      tabIndex={-1}
      aria-labelledby="hero-title"
      onPointerMove={handlePointerMove}
      onPointerLeave={() => setOffset({ x: 0, y: 0 })}
      className="on-dark bg-charcoal text-ivory"
    >
      <div className="gutter flex flex-col gap-[27px] py-[42px] md:py-[54px] xl:gap-[41px] xl:py-[69px]">
        <div className="hero-enter flex items-center gap-[10px]" style={{ '--enter-delay': '0ms' }}>
          <span aria-hidden="true" className="h-px w-5 shrink-0 bg-lime" />
          <p className="font-mono text-[11px] uppercase leading-[14px] tracking-[1.25px] text-lime xl:text-[13px] xl:leading-[17px]">
            {site.name}
          </p>
        </div>

        <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between xl:gap-[45px]">
          <div className="flex min-w-0 flex-1 flex-col items-start gap-5 xl:gap-6">
            <h1
              id="hero-title"
              className="hero-enter font-display text-[36px] font-medium leading-[38px] tracking-[-1.9px] text-ivory max-[350px]:text-[31px] max-[350px]:leading-[34px] md:text-[49px] md:leading-[51px] lg:text-[66px] lg:leading-[68px] lg:tracking-[-4px] xl:text-[85px] xl:leading-[86px] xl:tracking-[-5.7px]"
              style={{ '--enter-delay': '80ms' }}
            >
              Building thoughtful
              <br className="hidden sm:inline" /> software. Solving
              <br className="hidden sm:inline" /> meaningful problems.
            </h1>
            <p
              className="hero-enter font-display text-[17px] font-medium leading-[22px] tracking-[-0.35px] text-lime md:text-[21px] md:leading-[27px] xl:text-[22px] xl:leading-[29px]"
              style={{ '--enter-delay': '160ms' }}
            >
              {site.title}
            </p>
            <p
              className="hero-enter max-w-[342px] text-[15px] leading-[24px] text-muted-dark md:text-[16px] md:leading-[25px] xl:max-w-[510px] xl:text-[17px] xl:leading-[27px]"
              style={{ '--enter-delay': '220ms' }}
            >
              I build web applications and AI tools that make complex workflows easier to use.
            </p>
          </div>

          <SystemsGrid offset={offset} />
        </div>

        <div className="hero-enter flex flex-wrap items-center gap-3" style={{ '--enter-delay': '290ms' }}>
          <Link
            to="/#work"
            className="group inline-flex min-h-[45px] items-center gap-2 rounded-[3px] bg-lime px-[19px] py-[13px] text-[14px] font-semibold leading-[19px] text-charcoal transition-opacity hover:opacity-90"
          >
            View Work
            <ArrowDown size={15} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-y-0.5" />
          </Link>
          {links.resume && (
            <a
              href={links.resume}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex min-h-[45px] items-center gap-2 rounded-[3px] border border-outline-dark bg-charcoal px-[19px] py-[13px] text-[14px] font-semibold leading-[19px] text-ivory transition-colors hover:border-lime hover:text-lime"
            >
              Resume
              <ArrowUpRight size={15} aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          )}
        </div>
      </div>

      <div className="hero-enter border-t border-divider-dark" style={{ '--enter-delay': '340ms' }}>
        <div className="gutter flex flex-wrap items-center justify-between gap-4 py-[15px] xl:py-[20px]">
          <div className="flex flex-col gap-1 font-mono text-[10px] leading-[14px] md:flex-row md:items-center md:gap-[22px] xl:gap-6 xl:text-[11px] xl:leading-[15px]">
            <p className="uppercase text-ivory">
              {site.location}
              {puneTime && <span className="text-muted-dark">{` · ${puneTime} IST`}</span>}
            </p>
            <p className="text-lime">
              <span aria-hidden="true" className="dot-pulse mr-2 inline-block">●</span>
              Availability: enquire
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

