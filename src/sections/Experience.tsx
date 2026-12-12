import { m } from 'motion/react'
import { content, type ExperienceEntry } from '../content'
import { Container } from '../components/ui/Container'
import { SectionHeader } from '../components/ui/SectionHeader'
import { useReveal } from '../lib/useReveal'

const work = content.experience.filter((e) => !e.volunteer)
const volunteering = content.experience.filter((e) => e.volunteer)

export function Experience() {
  const reveal = useReveal()
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-line py-20 md:py-28">
      <Container>
        <m.div {...reveal}>
          <SectionHeader id="experience-title" kicker="Experience" title="Where I have worked" />
        </m.div>

        <m.div {...reveal} className="mt-12 md:mt-16">
          <Timeline entries={work} />
        </m.div>

        <m.div {...reveal} className="mt-16 border-t border-line pt-10">
          <h3 className="font-mono text-xs text-muted">Volunteering</h3>
          <div className="mt-6">
            <Timeline entries={volunteering} quiet />
          </div>
        </m.div>
      </Container>
    </section>
  )
}

// Dates sit in a left column on md+, above the entry on phones; a hairline rail runs down the entries.
function Timeline({ entries, quiet = false }: { entries: ExperienceEntry[]; quiet?: boolean }) {
  const Heading = quiet ? 'h4' : 'h3'
  return (
    <ol>
      {entries.map((e) => (
        // The spacing lives inside the railed column (not as a gap) so the rail runs unbroken.
        <li key={e.org} className={`group md:grid-12 ${quiet ? 'pb-8' : 'pb-12'} last:pb-0 md:pb-0`}>
          <p className="font-mono text-[0.8125rem] text-muted md:col-span-3 md:pt-1">{e.period}</p>
          <div className={`relative mt-2 md:col-span-9 md:mt-0 md:border-l md:border-line md:pl-8 md:group-last:pb-0 ${quiet ? 'md:pb-8' : 'md:pb-12'}`}>
            <span aria-hidden="true" className="absolute -left-[4.5px] top-2 hidden size-2 rounded-full border border-muted bg-bg md:block" />
            <Heading className={quiet ? 'text-base font-medium' : 'text-xl font-medium tracking-[-0.01em]'}>{e.org}</Heading>
            <p className="mt-1 text-sm text-muted">
              {e.role}
              {e.location && ` · ${e.location}`}
            </p>
            <ul className={`mt-4 grid max-w-[70ch] gap-2 ${quiet ? 'text-sm text-muted' : 'text-[0.9375rem]'}`}>
              {e.points.map((p) => (
                <li key={p} className="relative pl-4 leading-relaxed before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2 before:bg-muted">
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </li>
      ))}
    </ol>
  )
}
