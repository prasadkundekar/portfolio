import useDocumentMeta from '../hooks/useDocumentMeta'
import Hero from '../components/sections/Hero'
import SelectedWork from '../components/sections/SelectedWork'
import About from '../components/sections/About'
import Background from '../components/sections/Background'
import Contact from '../components/sections/Contact'

export default function Home() {
  useDocumentMeta({
    title: 'Prasad Kundekar — Software Engineer & AI Developer',
    description:
      'Portfolio of Prasad Kundekar, a Software Engineer & AI Developer in Pune, India. Explore TaskFlow, DocuMind AI, and HostelHub.',
  })
  return (
    <>
      <Hero />
      <SelectedWork />
      <About />
      <Background />
      <Contact />
    </>
  )
}
