import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { projects } from '../../data/projects'
import SectionLabel from '../ui/SectionLabel'
import StatusBadge from '../ui/StatusBadge'
import Tag from '../ui/Tag'
import { mockupComponents } from '../mockups/ProjectMockups'

const FRAME_TONES = {
  taskflow: 'bg-frame-taskflow',
  documind: 'bg-frame-documind',
  hostel: 'bg-frame-hostel',
}

export default function SelectedWork() {
  return (
    <section id="work" tabIndex={-1} aria-labelledby="work-title" className="bg-surface text-charcoal">
      <div className="gutter flex flex-col gap-[34px] py-[58px] md:py-[72px] xl:gap-[37px] xl:pb-[88px] xl:pt-[78px]">
        <div className="flex flex-col gap-3">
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
        </div>

        {projects.map((project) => {
          const Mockup = mockupComponents[project.slug]
          const frameTone = FRAME_TONES[project.frameTone] ?? 'bg-frame-taskflow'
          return (
            <div key={project.slug}>
              <div className="mb-[34px] h-px w-full bg-divider xl:mb-[37px]" />
              <article className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-[36px] xl:gap-[42px]">
                <figure
                  className={`flex w-full flex-col gap-[13px] rounded-[3px] p-4 sm:p-5 lg:w-[60%] lg:shrink-0 xl:w-[828px] xl:px-[24px] xl:py-[23px] ${frameTone}`}
                >
                  {project.mockup ? (
                    <img
                      src={project.mockup}
                      alt={project.mockupAlt}
                      className="h-auto w-full rounded-[9px] border border-[#bcc6c5] object-cover"
                    />
                  ) : (
                    Mockup && <Mockup />
                  )}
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
                        className="inline-flex min-h-11 items-center gap-2 text-[13px] font-semibold leading-[18px] text-charcoal underline-offset-4 hover:underline"
                      >
                        {project.caseStudyLabel ?? 'Read case study'}
                        <ArrowRight size={15} aria-hidden="true" />
                      </Link>
                    )}
                    {project.repo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex min-h-11 items-center gap-1.5 text-[13px] font-semibold leading-[18px] text-olive underline-offset-4 hover:text-charcoal hover:underline"
                      >
                        GitHub
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </div>
          )
        })}
      </div>
    </section>
  )
}

