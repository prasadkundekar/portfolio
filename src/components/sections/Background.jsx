import { ArrowUpRight } from 'lucide-react'
import { certifications, education, experience, skills } from '../../data/site'
import SectionLabel from '../ui/SectionLabel'
import Tag from '../ui/Tag'

function BackgroundRow({ id, label, title, compact = false, children }) {
  return (
    <div
      id={id}
      tabIndex={id ? -1 : undefined}
      aria-labelledby={id ? `${id}-title` : undefined}
      className="flex flex-col gap-6 border-t border-divider py-9 md:flex-row md:items-start md:gap-12 md:py-[42px] xl:gap-[70px] xl:py-[46px]"
    >
      <div className="flex flex-col gap-[9px] md:w-[220px] md:shrink-0 lg:w-[280px] xl:w-[335px]">
        <SectionLabel>{label}</SectionLabel>
        <h2
          id={id ? `${id}-title` : undefined}
          className={`font-display font-medium tracking-[-2.4px] text-charcoal md:tracking-[-3px] xl:tracking-[-3.7px] ${
            compact
              ? 'text-[36px] leading-[40px] md:text-[38px] md:leading-[44px] xl:text-[43px] xl:leading-[52px]'
              : 'text-[40px] leading-[42px] md:text-[46px] md:leading-[48px] xl:text-[54px] xl:leading-[56px]'
          }`}
        >
          {title}
        </h2>
      </div>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  )
}

export default function Background() {
  const skillGroups = Object.entries(skills).filter(([, items]) => items.length > 0)

  return (
    <section aria-label="Experience, skills, education and certifications" className="bg-surface text-charcoal">
      <div className="gutter py-[22px] md:py-[38px] xl:py-[58px]">
        {experience.length > 0 && (
          <BackgroundRow id="experience" label="03 / Timeline" title="Experience">
            <ul className="flex flex-col gap-5">
              {experience.map((entry) => {
                const heading = [entry.type, entry.organisation].filter(Boolean).join(', ')
                return (
                  <li key={heading} className="flex flex-col gap-2">
                    <h3 className="font-display text-[24px] font-medium leading-[30px] tracking-[-0.5px] text-charcoal md:text-[27px] md:leading-[33px] xl:text-[30px] xl:leading-[35px] xl:tracking-[-0.65px]">
                      {heading}
                    </h3>
                    {entry.role && <p className="text-[16px] font-semibold text-charcoal">{entry.role}</p>}
                    {entry.dates && (
                      <p className="font-mono text-[11px] uppercase tracking-[0.8px] text-muted">{entry.dates}</p>
                    )}
                    {entry.contributions.length > 0 && (
                      <ul className="mt-1 list-disc space-y-1.5 pl-5 text-[15px] leading-[24px] text-muted">
                        {entry.contributions.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    )}
                  </li>
                )
              })}
            </ul>
          </BackgroundRow>
        )}

        {skillGroups.length > 0 && (
          <BackgroundRow id="skills" label="04 / Toolkit" title="Skills">
            <div className="flex flex-col gap-[19px]">
              {skillGroups.map(([category, items]) => (
                <div key={category} className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-[18px]">
                  <h3 className="text-[13px] font-semibold leading-[19px] text-charcoal sm:w-[116px] sm:shrink-0 xl:w-[147px]">
                    {category}
                  </h3>
                  <ul className="flex min-w-0 flex-1 flex-wrap gap-[6px_7px]" aria-label={`${category} skills`}>
                    {items.map((skill) => (
                      <li key={skill}>
                        <Tag>{skill}</Tag>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </BackgroundRow>
        )}

        {education.length > 0 && (
          <BackgroundRow id="education" label="05 / Background" title="Education">
            <ul className="flex flex-col gap-6">
              {education.map((item) => (
                <li key={`${item.degree}-${item.institution}`} className="flex flex-col gap-3 xl:gap-[19px]">
                  {item.period && <SectionLabel>{item.period}</SectionLabel>}
                  <h3 className="font-display text-[25px] font-medium leading-[30px] tracking-[-0.7px] text-charcoal md:text-[29px] md:leading-[34px] xl:text-[33px] xl:leading-[38px] xl:tracking-[-0.9px]">
                    {item.degree}
                  </h3>
                  <p className="text-[16px] leading-[24px] text-muted xl:text-[17px] xl:leading-[25px]">
                    {item.institution}
                  </p>
                </li>
              ))}
            </ul>
          </BackgroundRow>
        )}

        {certifications.length > 0 && (
          <BackgroundRow id="certifications" label="06 / Credentials" title="Certifications" compact>
            <ul className="flex flex-col divide-y divide-divider">
              {certifications.map((cert) => (
                <li key={cert.name} className="flex flex-col gap-1 py-4 first:pt-0 last:pb-0">
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h3 className="text-[16px] font-semibold leading-[23px] text-charcoal xl:text-[18px] xl:leading-[26px]">
                      {cert.url ? (
                        <a
                          href={cert.url}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
                        >
                          {cert.name}
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      ) : (
                        cert.name
                      )}
                    </h3>
                    {cert.date && (
                      <span className="font-mono text-[11px] uppercase tracking-[0.6px] text-muted">
                        {cert.date}
                      </span>
                    )}
                  </div>
                  {cert.issuer && (
                    <p className="text-[14px] leading-[21px] text-muted xl:text-[15px] xl:leading-[22px]">
                      {cert.issuer}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </BackgroundRow>
        )}
      </div>
    </section>
  )
}

