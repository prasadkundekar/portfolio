export default function SectionLabel({ children, dark = false }) {
  return <p className={`font-mono text-[11px] uppercase leading-[14px] tracking-[0.08em] ${dark ? 'text-lime' : 'text-olive'}`}>{children}</p>
}
