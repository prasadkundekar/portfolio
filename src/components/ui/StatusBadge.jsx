const tones = {
  lime: 'bg-lime text-charcoal px-2 py-1 text-xs',
  dev: 'bg-badge-dev-bg text-badge-dev-text rounded-[2px] px-[9px] py-[4px] text-[10px] leading-[14px]',
}
export default function StatusBadge({ children, tone = 'lime' }) {
  return <span className={`inline-flex items-start font-mono uppercase ${tones[tone] ?? tones.lime}`}>{children}</span>
}
