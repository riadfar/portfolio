import { m } from 'motion/react'
import { content } from '../content'
import { Container } from '../components/ui/Container'
import { SectionHeader } from '../components/ui/SectionHeader'
import { useReveal } from '../lib/useReveal'

const { about, education, languages, person } = content
const label = 'font-mono text-xs text-muted'

export function About() {
  const reveal = useReveal()
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-line py-20 md:py-28">
      <Container className="grid gap-12 md:grid-12">
        <m.div {...reveal} className="md:col-span-5 lg:col-span-4">
          <img
            src={person.photo}
            alt="Portrait of Riad Al Farhan"
            width={800}
            height={1000}
            loading="lazy"
            decoding="async"
            className="block h-auto w-full max-w-sm rounded-md border border-line md:max-w-none"
          />
        </m.div>

        <m.div {...reveal} className="md:col-span-7 lg:col-span-7 lg:col-start-6">
          <SectionHeader id="about-title" kicker="About" title={person.name} />
          <div className="mt-8 grid max-w-[70ch] gap-5 leading-relaxed md:text-lg">
            {about.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="mt-12 grid gap-8 border-t border-line pt-8 sm:grid-cols-[3fr_2fr]">
            <div>
              <h3 className={label}>Education</h3>
              <p className="mt-3 font-medium">{education.degree}</p>
              <p className="mt-1 text-sm text-muted">
                {education.school} · {education.year}
              </p>
              <p className="mt-1 text-sm text-muted">{education.detail}</p>
            </div>
            <div>
              <h3 className={label}>Languages</h3>
              <dl className="mt-3 grid gap-1 text-sm">
                {languages.map((l) => (
                  <div key={l.name} className="flex gap-2">
                    <dt className="font-medium">{l.name}</dt>
                    <dd className="text-muted">— {l.level}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </m.div>
      </Container>
    </section>
  )
}
