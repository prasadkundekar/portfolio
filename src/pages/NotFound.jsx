import { Link } from 'react-router'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import useDocumentMeta from '../hooks/useDocumentMeta'
import SectionLabel from '../components/ui/SectionLabel'

export default function NotFound() {
  useDocumentMeta({
    title: 'Page Not Found — Prasad Kundekar',
    description: 'The requested page could not be found on Prasad Kundekar’s portfolio.',
  })
  return (
    <section aria-labelledby="not-found-title" className="bg-ivory text-charcoal">
      <div className="gutter flex min-h-[60vh] flex-col items-start justify-center gap-6 py-20 md:py-28">
        <SectionLabel>404 / Not Found</SectionLabel>
        <h1
          id="not-found-title"
          className="font-display text-[48px] font-medium leading-[50px] tracking-[-2.8px] text-charcoal md:text-[68px] md:leading-[70px] md:tracking-[-4px] xl:text-[85px] xl:leading-[86px] xl:tracking-[-5.7px]"
        >
          Page not found.
        </h1>
        <p className="max-w-[460px] text-[15px] leading-[24px] text-muted md:text-[17px] md:leading-[27px]">
          The page you’re looking for doesn’t exist or may have moved. Head back to the portfolio to explore selected work.
        </p>
        <div className="flex flex-wrap items-center gap-4 pt-2">
          <Link
            to="/"
            className="inline-flex min-h-[45px] items-center gap-2 rounded-[3px] bg-lime px-[19px] py-[13px] text-[14px] font-semibold leading-[19px] text-charcoal transition-opacity hover:opacity-90"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            Back to home
          </Link>
          <Link
            to="/#work"
            className="inline-flex min-h-[45px] items-center gap-2 px-2 text-[14px] font-semibold leading-[19px] text-charcoal underline-offset-4 hover:underline"
          >
            Selected work
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
