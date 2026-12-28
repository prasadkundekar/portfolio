import SectionLabel from '../ui/SectionLabel'
export default function Section({ id, label, title, dark, children }) {
  return (
    <section id={id} tabIndex={-1} aria-labelledby={`${id}-title`} className={dark ? 'on-dark bg-charcoal text-ivory' : ''}>
      <div className="gutter py-16 md:py-24">
        {label && <SectionLabel>{label}</SectionLabel>}
        <h2 id={`${id}-title`} className="mt-3 font-display text-4xl tracking-tight md:text-6xl">{title}</h2>
        {children}
      </div>
    </section>
  )
}
