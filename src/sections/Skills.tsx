import { m } from 'motion/react'
import { content } from '../content'
import { TechOrbit } from '../components/TechOrbit'
import { Container } from '../components/ui/Container'
import { SectionHeader } from '../components/ui/SectionHeader'
import { useReveal } from '../lib/useReveal'

// Plain grouped lists: no bars, ratings or percentages.
export function Skills() {
  const reveal = useReveal()
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-line py-20 md:py-28">
      <Container className="grid gap-12 lg:grid-12">
        <m.div {...reveal} className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <SectionHeader id="skills-title" kicker="Skills" title="Tools and practices" />
            <TechOrbit className="mx-auto mt-10 max-w-[22rem] lg:mx-0 lg:mt-14" />
          </div>
        </m.div>
        <m.div {...reveal} className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:col-span-8">
          {content.skills.map((g) => (
            <div key={g.group} className="border-t border-line pt-5">
              <h3 className="font-mono text-xs text-muted">{g.group}</h3>
              <ul className="mt-3 flex flex-wrap gap-x-2 gap-y-1 text-[0.9375rem] leading-relaxed">
                {g.items.map((s) => (
                  <li key={s} className="not-last:after:ml-2 not-last:after:text-muted not-last:after:content-['·']">
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </m.div>
      </Container>
    </section>
  )
}
