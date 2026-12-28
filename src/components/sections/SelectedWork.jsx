import { useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { additionalProjects, projects } from '../../data/projects'
import SectionLabel from '../ui/SectionLabel'
import StatusBadge from '../ui/StatusBadge'
import Tag from '../ui/Tag'
import Reveal from '../ui/Reveal'
import { mockupComponents } from '../mockups/ProjectMockups'

const ARCHIVE_FILTERS = ['All', 'Full-Stack', 'AI']

const FRAME_TONES = {
  taskflow: 'bg-frame-taskflow',
  documind: 'bg-frame-documind',
  hostel: 'bg-frame-hostel',
}

export default function SelectedWork() {
  const [filter, setFilter] = useState('All')
  const visibleArchive =
    filter === 'All'
      ? additionalProjects
      : additionalProjects.filter((item) => item.category === filter)

  return (
    <section id="work" tabIndex={-1} aria-labelledby="work-title" className="bg-surface text-charcoal">
      <div className="gutter flex flex-col gap-[34px] py-[58px] md:py-[72px] xl:gap-[37px] xl:pb-[88px] xl:pt-[78px]">
        <Reveal className="flex flex-col gap-3">
          <SectionLabel>01 / Project Index</SectionLabel>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <h2
              id="work-title"
              className="font-display text-[42px] font-medium leading-[44px] tracking-[-2.6px] text-charcoal md:text-[58px] md:leading-[60px] md:tracking-[-3.7px] xl:text-[77px] xl:leading-[80px] xl:tracking-[-5px]"
            >
              Selected work.
            </h2>
            <p className="max-w-[320px] text-[14px] leading-[20px] text-muted xl:max-w-[320px] xl:text-[15px] xl:leading-[21px]">
              Three projects across productivity,
              <br className="hidden lg:inline" /> document AI and location-based search.
            </p>
          </div>
        </Reveal>

        {projects.map((project, idx) => {
          const Mockup = mockupComponents[project.slug]
          const frameTone = FRAME_TONES[project.frameTone] ?? 'bg-frame-taskflow'
          return (
            <Reveal key={project.slug} delay={idx * 60}>
              <div className="mb-[34px] h-px w-full bg-divider xl:mb-[37px]" />
              <article className="group flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-[36px] xl:gap-[42px]">
                <figure
                  className={`flex w-full flex-col gap-[13px] rounded-[3px] p-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] sm:p-5 lg:w-[60%] lg:shrink-0 lg:group-hover:-translate-y-0.5 xl:w-[828px] xl:px-[24px] xl:py-[23px] ${frameTone}`}
                >
                  <div className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:group-hover:scale-[1.012]">
                    {project.mockup ? (
                      <img
                        src={project.mockup}
                        alt={project.mockupAlt}
                        loading="lazy"
                        className="h-auto w-full rounded-[9px] border border-[#bcc6c5] object-cover"
                      />
                    ) : (
                      Mockup && <Mockup />
                    )}
                  </div>
                  <figcaption className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase leading-[14px] text-caption">
                    <span>{project.figureLabel}</span>
                    <span>{project.figureTag}</span>
                  </figcaption>
                </figure>

                <div className="flex min-w-0 flex-1 flex-col items-start gap-[15px]">
                  <p className="font-mono text-[10px] uppercase leading-[14px] tracking-[0.45px] text-olive">
                    {project.category}
                  </p>
                  {project.status && (
                    <StatusBadge tone="dev">{project.status}</StatusBadge>
                  )}
                  <h3 className="font-display text-[36px] font-medium leading-[38px] tracking-[-2px] text-charcoal md:text-[42px] md:leading-[44px] md:tracking-[-2.4px] xl:text-[49px] xl:leading-[50px] xl:tracking-[-3px]">
                    {project.name}
                  </h3>
                  <p className="text-[15px] leading-[23px] text-muted">
                    {project.description}
                  </p>
                  <ul className="flex flex-wrap gap-[6px]" aria-label={`${project.name} highlights`}>
                    {project.displayTags.map((tag) => (
                      <li key={tag}>
                        <Tag>{tag}</Tag>
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
                    {project.caseStudy && (
                      <Link
                        to={`/projects/${project.slug}`}
                        className="group/link inline-flex min-h-11 items-center gap-2 text-[13px] font-semibold leading-[18px] text-charcoal underline-offset-4 hover:underline"
                      >
                        {project.caseStudyLabel ?? 'Read case study'}
                        <ArrowRight size={15} aria-hidden="true" className="transition-transform duration-200 group-hover/link:translate-x-1" />
                      </Link>
                    )}
                    {project.repo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noreferrer"
                        className="group/repo inline-flex min-h-11 items-center gap-1.5 text-[13px] font-semibold leading-[18px] text-olive underline-offset-4 hover:text-charcoal hover:underline"
                      >
                        GitHub
                        <ArrowUpRight size={14} aria-hidden="true" className="transition-transform duration-200 group-hover/repo:-translate-y-0.5 group-hover/repo:translate-x-0.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          )
        })}

        {additionalProjects.length > 0 && (
          <Reveal id="more-projects" tabIndex={-1} className="mt-6 flex flex-col gap-6 border-t border-divider pt-12">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="flex flex-col gap-2">
                <SectionLabel>More Projects / Archive</SectionLabel>
                <h3 className="font-display text-[28px] font-medium leading-[32px] tracking-[-1.2px] text-charcoal md:text-[34px] md:leading-[38px]">
                  Additional builds.
                </h3>
              </div>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter additional projects">
                {ARCHIVE_FILTERS.map((option) => {
                  const active = filter === option
                  return (
                    <button
                      key={option}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFilter(option)}
                      className={`inline-flex min-h-9 cursor-pointer items-center rounded-full border px-3.5 font-mono text-[11px] uppercase leading-[14px] transition-colors ${
                        active
                          ? 'border-charcoal bg-charcoal text-lime'
                          : 'border-line bg-ivory text-charcoal hover:border-charcoal'
                      }`}
                    >
                      {option}
                    </button>
                  )
                })}
              </div>
            </div>

            <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {visibleArchive.map((item) => (
                <li
                  key={item.slug}
                  className="flex flex-col gap-3 rounded-[3px] border border-divider bg-ivory p-5 transition-colors hover:border-olive"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase leading-[14px] tracking-[0.6px] text-olive">
                      {item.category}
                    </span>
                    <span className="font-mono text-[10px] leading-[14px] text-muted">
                      {item.meta}
                    </span>
                  </div>
                  <h4 className="font-display text-[22px] font-medium leading-[26px] tracking-[-0.5px] text-charcoal">
                    {item.name}
                  </h4>
                  <p className="flex-1 text-[14px] leading-[21px] text-muted">
                    {item.summary}
                  </p>
                  <ul className="flex flex-wrap gap-[6px] pt-1" aria-label={`${item.name} stack`}>
                    {item.stack.map((tech) => (
                      <li key={tech}>
                        <Tag>{tech}</Tag>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </Reveal>
        )}
      </div>
    </section>
  )
}

