import { ExternalLink } from 'lucide-react'
import { m } from 'motion/react'
import { content, type Project } from '../content'
import { Container } from '../components/ui/Container'
import { SectionHeader } from '../components/ui/SectionHeader'
import { useReveal } from '../lib/useReveal'

const [talix, ...others] = content.projects
const label = 'font-mono text-xs text-muted'

export function Projects() {
  const reveal = useReveal()
  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-line py-20 md:py-28">
      <Container>
        <m.div {...reveal}>
          <SectionHeader id="projects-title" kicker="Projects" title="Talix and other projects" />
        </m.div>

        {/* Talix leads as a wide block: the story on the left, the evidence on the right. */}
        <m.article {...reveal} aria-labelledby="project-talix" className="mt-12 grid gap-10 md:mt-16 lg:grid-12">
          <div className="lg:col-span-5">
            <p className={label}>{talix.kind}</p>
            <h3 id="project-talix" className="mt-3 text-3xl font-medium leading-tight tracking-[-0.02em] md:text-4xl">
              {talix.name}
            </h3>
            <p className="mt-4 max-w-[70ch] leading-relaxed text-muted">{talix.summary}</p>
            <Stack project={talix} className="mt-6" />
          </div>
          <ul className="lg:col-span-7">
            {talix.points?.map((p) => (
              <li key={p} className="border-t border-line py-4 text-[0.9375rem] leading-relaxed last:border-b">
                {p}
              </li>
            ))}
          </ul>
        </m.article>

        {/* The rest: a light three-column list split by hairlines, not cards. */}
        <m.ul {...reveal} className="mt-16 grid border-t border-line md:mt-20 md:grid-cols-3">
          {others.map((p) => (
            <li key={p.name} className="group border-b border-line py-8 md:border-b-0 md:border-l md:px-8 md:first:border-l-0 md:first:pl-0 md:last:pr-0">
              <p className={label}>{p.kind}</p>
              <h3 className="mt-2 text-lg font-medium transition-colors duration-200 group-hover:text-accent">{p.name}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-muted">{p.summary}</p>
              {p.points && (
                <ul className="mt-3 grid gap-2 text-sm leading-relaxed text-muted">
                  {p.points.map((pt) => (
                    <li key={pt} className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2 before:bg-muted">
                      {pt}
                    </li>
                  ))}
                </ul>
              )}
              <Stack project={p} className="mt-4" />
              {p.link && (
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 rounded-sm text-sm font-medium underline-offset-4 hover:underline"
                >
                  Source on GitHub
                  <ExternalLink aria-hidden className="size-3.5 text-muted" /> <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </li>
          ))}
        </m.ul>
      </Container>
    </section>
  )
}

function Stack({ project, className }: { project: Project; className: string }) {
  return (
    <ul aria-label="Stack" className={`flex flex-wrap gap-x-2 font-mono text-xs text-muted ${className}`}>
      {project.stack.map((s) => (
        <li key={s} className="not-last:after:ml-2 not-last:after:content-['·']">
          {s}
        </li>
      ))}
    </ul>
  )
}
