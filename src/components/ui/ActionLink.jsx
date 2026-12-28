import { Link } from 'react-router'
import { ArrowUpRight } from 'lucide-react'
export default function ActionLink({ to, href, children, icon: Icon = ArrowUpRight }) {
  if (!to && !href) return null
  const Tag = to ? Link : 'a'
  return <Tag {...(to ? { to } : { href })} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold hover:underline underline-offset-4">{children}<Icon size={16} aria-hidden="true" /></Tag>
}
