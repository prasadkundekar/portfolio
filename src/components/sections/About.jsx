import { about } from '../../data/site'
import SectionLabel from '../ui/SectionLabel'
import Reveal from '../ui/Reveal'

export default function About() {
  return (
    <section id="about" tabIndex={-1} aria-labelledby="about-title" className="bg-ivory text-charcoal">
      <div className="gutter flex flex-col gap-[31px] py-[55px] md:flex-row md:items-center md:gap-12 md:py-[72px] xl:gap-[97px] xl:py-[94px]">
        <Reveal className="flex min-w-0 flex-1 flex-col items-start gap-[13px] md:gap-[16px] xl:gap-[19px]">
          <SectionLabel>{about.eyebrow}</SectionLabel>
          <h2
            id="about-title"
            className="font-display text-[42px] font-medium leading-[45px] tracking-[-2.4px] text-charcoal md:text-[56px] md:leading-[58px] md:tracking-[-3px] xl:text-[73px] xl:leading-[76px] xl:tracking-[-3.7px]"
          >
            {about.heading}
          </h2>
          <p className="font-display text-[21px] font-medium leading-[27px] tracking-[-0.4px] text-charcoal md:text-[24px] md:leading-[31px] xl:text-[27px] xl:leading-[35px] xl:tracking-[-0.5px]">
            {about.lead}
          </p>
          {about.paragraphs.map((text) => (
            <p
              key={text}
              className="max-w-[535px] text-[15px] leading-[24px] text-muted md:text-[16px] md:leading-[25px] xl:text-[17px] xl:leading-[27px]"
            >
              {text}
            </p>
          ))}
        </Reveal>

        <Reveal
          as="aside"
          delay={100}
          aria-label="Profile at a glance"
          className="flex w-full flex-col gap-[14px] md:w-[260px] md:shrink-0 md:pt-[18px] lg:w-[320px] xl:w-[360px]"
        >
          <SectionLabel>At a glance</SectionLabel>
          <dl className="flex flex-col gap-[14px]">
            {about.atAGlance.map((item) => (
              <div key={item.label} className="flex flex-col gap-1 border-t border-divider pt-[14px]">
                <dt className="font-mono text-[11px] uppercase leading-[14px] tracking-[0.8px] text-muted">
                  {item.label}
                </dt>
                <dd className="text-[15px] leading-[23px] text-charcoal">{item.value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  )
}

