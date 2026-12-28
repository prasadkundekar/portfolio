import { Link } from 'react-router'
import { ArrowLeft, Image as ImageIcon } from 'lucide-react'
import useDocumentMeta from '../hooks/useDocumentMeta'
import { projects } from '../data/projects'
import SectionLabel from '../components/ui/SectionLabel'
import Tag from '../components/ui/Tag'
import { TaskFlowMockup } from '../components/mockups/ProjectMockups'

const STATUS_BADGE = {
  unit: { label: 'Unit-test covered', className: 'bg-frame-taskflow text-caption' },
  tested: { label: 'Verified in app', className: 'bg-lime text-charcoal' },
  code: { label: 'Implemented', className: 'border border-line bg-surface text-muted' },
}

export default function CaseStudy() {
  const project = projects.find((p) => p.slug === 'taskflow')
  const content = project.caseStudyContent
  const screenshots = project.screenshots ?? []
  useDocumentMeta({
    title: 'TaskFlow Case Study — Prasad Kundekar',
    description:
      'Case study of TaskFlow, a browser-based productivity application using HTML, CSS, JavaScript ES modules, PHP, LocalStorage, and Web Locks API.',
  })

  return (
    <article className="flex flex-col">
      {/* Case study hero */}
      <header className="on-dark bg-charcoal text-ivory">
        <div className="gutter flex flex-col gap-[18px] py-[47px] md:py-[58px] xl:gap-[22px] xl:py-[79px]">
          <SectionLabel dark>{content.eyebrow}</SectionLabel>
          <h1 className="font-display text-[64px] font-medium leading-[66px] tracking-[-4px] text-ivory md:text-[102px] md:leading-[104px] md:tracking-[-6.5px] xl:text-[151px] xl:leading-[148px] xl:tracking-[-10px]">
            {project.name}
          </h1>
          <p className="font-display text-[26px] font-medium leading-[31px] tracking-[-0.8px] text-ivory md:text-[34px] md:leading-[40px] md:tracking-[-1.1px] xl:text-[40px] xl:leading-[46px] xl:tracking-[-1.5px]">
            {content.tagline}
          </p>
          <p className="max-w-[650px] text-[15px] leading-[24px] text-[#adb1aa] md:text-[17px] md:leading-[26px] xl:text-[18px] xl:leading-[28px]">
            {content.summary}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[11px] uppercase leading-[14px] tracking-[0.72px]">
            {content.topics.map((topic, idx) => (
              <span key={topic} className="inline-flex items-center gap-6">
                {idx > 0 && (
                  <span aria-hidden="true" className="text-[#adb2ab]">
                    /
                  </span>
                )}
                <span className="text-lime">{topic}</span>
              </span>
            ))}
          </div>
        </div>
      </header>

      {/* Product preview */}
      <section aria-label="TaskFlow interface preview" className="bg-surface text-charcoal">
        <div className="gutter flex flex-col gap-6 py-8 md:py-10 xl:py-[48px]">
          <figure className="flex flex-col gap-[17px] rounded-[3px] bg-frame-taskflow p-4 sm:p-6 md:px-10 md:py-8 xl:px-[55px] xl:py-[36px]">
            {project.mockup ? (
              <img
                src={project.mockup}
                alt={project.mockupAlt}
                className="h-auto w-full rounded-[9px] border border-[#bcc6c5] object-cover"
              />
            ) : (
              <TaskFlowMockup />
            )}
            <figcaption className="flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] uppercase leading-[14px] text-caption">
              <span>{project.figureLabel}</span>
              <span>Illustrative workspace — not a live screenshot</span>
            </figcaption>
          </figure>

          {/* Configurable real screenshot slots */}
          {screenshots.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2">
              {screenshots.map((shot) => (
                <figure key={shot.src} className="flex flex-col gap-2 rounded-[3px] border border-divider bg-ivory p-3">
                  <img src={shot.src} alt={shot.alt} className="h-auto w-full rounded-[3px] object-cover" />
                  <figcaption className="font-mono text-[10px] uppercase leading-[14px] text-muted">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2" aria-label="Reserved spaces for future screenshots">
              {content.screenshotSlots.map((slot) => (
                <div
                  key={slot.label}
                  className="flex min-h-[168px] flex-col items-center justify-center gap-2 rounded-[3px] border border-dashed border-line bg-ivory px-6 py-8 text-center"
                >
                  <ImageIcon size={20} className="text-olive" aria-hidden="true" />
                  <p className="font-mono text-[11px] uppercase leading-[14px] tracking-[0.72px] text-olive">
                    {slot.label}
                  </p>
                  <p className="text-[14px] leading-[20px] text-muted">{slot.caption}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Case study details */}
      <section className="bg-ivory text-charcoal">
        <div className="gutter flex flex-col gap-12 py-14 md:gap-14 md:py-16 xl:gap-[56px] xl:py-[72px]">
          {/* Problem & Solution */}
          <div className="grid gap-10 md:grid-cols-2 md:gap-12 xl:gap-[66px]">
            {[content.problem, content.solution].map((block) => (
              <div key={block.label} className="flex flex-col gap-[13px]">
                <SectionLabel>{block.label}</SectionLabel>
                <h2 className="font-display text-[32px] font-medium leading-[35px] tracking-[-1.6px] text-charcoal md:text-[36px] md:leading-[39px] xl:text-[43px] xl:leading-[46px] xl:tracking-[-2.2px]">
                  {block.title}
                </h2>
                <p className="text-[15px] leading-[24px] text-muted xl:text-[17px] xl:leading-[27px]">
                  {block.body}
                </p>
              </div>
            ))}
          </div>

          <div className="h-px w-full bg-divider" />

          {/* Conceptual Architecture */}
          <div className="flex flex-col gap-5">
            <SectionLabel>03 / Architecture</SectionLabel>
            <h2 className="font-display text-[38px] font-medium leading-[41px] tracking-[-2.2px] text-charcoal md:text-[48px] md:leading-[50px] md:tracking-[-3px] xl:text-[58px] xl:leading-[61px] xl:tracking-[-3.7px]">
              How task updates flow.
            </h2>
            <p className="text-[15px] leading-[23px] text-muted xl:text-[16px]">
              Conceptual view of the browser-based workflow, not a deployment diagram.
            </p>
            <ol className="grid gap-3 rounded-[3px] bg-flow-surface p-5 md:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:items-center lg:gap-[10px] xl:p-6">
              {content.flow.map((item, idx) => (
                <li key={item.step} className="contents">
                  <div className="flex h-full flex-col gap-1.5 rounded-[3px] bg-ivory p-4">
                    <span className="font-mono text-[11px] uppercase leading-[14px] tracking-[0.72px] text-olive">
                      {item.step}
                    </span>
                    <h3 className="font-display text-[20px] font-medium leading-[23px] tracking-[-0.45px] text-charcoal xl:text-[21px]">
                      {item.title}
                    </h3>
                    <p className="text-[14px] leading-[20px] text-muted">{item.body}</p>
                  </div>
                  {idx < content.flow.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="hidden text-center text-[20px] font-semibold leading-[29px] text-[#516045] lg:block"
                    >
                      →
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>

          <div className="h-px w-full bg-divider" />

          {/* Features & Technology stack */}
          <div className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-start xl:gap-[66px]">
            <div className="flex flex-col gap-4">
              <SectionLabel>04 / Features</SectionLabel>
              <h2 className="font-display text-[38px] font-medium leading-[41px] tracking-[-2.2px] text-charcoal md:text-[48px] md:leading-[50px] md:tracking-[-3px] xl:text-[58px] xl:leading-[61px] xl:tracking-[-3.7px]">
                What it does.
              </h2>
              <p className="text-[14px] leading-[21px] text-muted">
                Implemented capabilities are distinguished from features covered by unit tests. No live browser test pass rates are claimed here.
              </p>
              <ul className="flex flex-col divide-y divide-divider border-t border-divider">
                {project.features.map((feat, idx) => {
                  const badge = STATUS_BADGE[feat.status] ?? STATUS_BADGE.code
                  return (
                    <li key={feat.label} className="flex flex-col gap-1.5 py-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-display text-[19px] font-medium leading-[23px] tracking-[-0.4px] text-charcoal xl:text-[20px]">
                          {`${String(idx + 1).padStart(2, '0')}  /  ${feat.label}`}
                        </h3>
                        <span
                          className={`inline-flex items-center rounded-[2px] px-2 py-[3px] font-mono text-[10px] uppercase leading-[14px] ${badge.className}`}
                        >
                          {badge.label}
                        </span>
                      </div>
                      {feat.detail && (
                        <p className="text-[14px] leading-[20px] text-muted">{feat.detail}</p>
                      )}
                    </li>
                  )
                })}
              </ul>
            </div>

            <aside aria-labelledby="tech-stack-title" className="flex flex-col gap-4 rounded-[3px] bg-surface p-6">
              <SectionLabel>05 / Technology</SectionLabel>
              <h2
                id="tech-stack-title"
                className="font-display text-[32px] font-medium leading-[35px] tracking-[-1.8px] text-charcoal xl:text-[43px] xl:leading-[46px] xl:tracking-[-2.5px]"
              >
                Technology stack
              </h2>

              <dl className="flex flex-col divide-y divide-divider border-t border-divider">
                {content.stackGroups.map((group) => (
                  <div key={group.label} className="flex flex-col gap-1 py-3.5">
                    <dt className="text-[15px] font-semibold leading-[22px] text-charcoal">{group.label}</dt>
                    <dd className="text-[14px] leading-[20px] text-muted">{group.value}</dd>
                  </div>
                ))}
              </dl>

              <ul className="flex flex-wrap gap-[6px]" aria-label="TaskFlow technologies">
                {project.stack.map((tech) => (
                  <li key={tech}>
                    <Tag>{tech}</Tag>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col gap-3 border-t border-divider pt-4">
                <h3 className="font-mono text-[11px] uppercase leading-[14px] tracking-[0.72px] text-olive">
                  Testing tools
                </h3>
                <ul className="flex flex-wrap gap-[6px]" aria-label="TaskFlow testing tools">
                  {project.testing.map((tool) => (
                    <li key={tool}>
                      <Tag>{tool}</Tag>
                    </li>
                  ))}
                </ul>
                <p className="text-[13px] leading-[19px] text-muted">
                  Listed as tooling only; browser test execution results are not claimed unless verified.
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Case study end band */}
      <section className="on-dark bg-charcoal text-ivory">
        <div className="gutter flex flex-col items-start justify-between gap-6 py-11 md:flex-row md:items-center md:py-[53px]">
          <div className="flex flex-col gap-[5px]">
            <SectionLabel dark>End / Case Study 01</SectionLabel>
            <h2 className="font-display text-[32px] font-medium leading-[36px] tracking-[-1px] text-ivory md:text-[38px] md:leading-[42px] xl:text-[44px] xl:leading-[48px] xl:tracking-[-1.35px]">
              Back to the portfolio.
            </h2>
          </div>
          <Link
            to="/#work"
            className="inline-flex min-h-11 items-center gap-2 text-[14px] font-semibold leading-[20px] text-lime underline-offset-4 hover:underline"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            Selected work
          </Link>
        </div>
      </section>
    </article>
  )
}
