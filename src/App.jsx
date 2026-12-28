import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer'
import useScrollToHash from './hooks/useScrollToHash'
import Home from './pages/Home'

const CaseStudy = lazy(() => import('./pages/CaseStudy'))
const NotFound = lazy(() => import('./pages/NotFound'))

function RouteFallback() {
  return (
    <div className="gutter py-20 text-sm text-muted" role="status">
      Loading page…
    </div>
  )
}

export default function App() {
  useScrollToHash()
  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[3px] focus:bg-lime focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-charcoal"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="flex-1">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects/taskflow" element={<CaseStudy />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}
