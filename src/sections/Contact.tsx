import { Download, ExternalLink } from 'lucide-react'
import { m } from 'motion/react'
import { content } from '../content'
import { ContactForm } from '../components/ContactForm'
import { CopyEmail } from '../components/CopyEmail'
import { Container } from '../components/ui/Container'
import { SectionHeader } from '../components/ui/SectionHeader'
import { buttonClass } from '../components/ui/buttonClass'
import type { Lens } from '../lib/lens'
import { useReveal } from '../lib/useReveal'

const { person } = content
const label = 'font-mono text-xs text-muted'

const PROFILES = [
  ['LinkedIn', person.linkedin],
  ['GitHub', person.github],
] as const

export function Contact({ lens }: { lens: Lens }) {
  const reveal = useReveal()
  const cvs = [...content.cvs].sort((a, b) => Number(b.lens === lens) - Number(a.lens === lens))

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-line py-24 md:py-32">
      <Container className="grid gap-14 lg:grid-12">
        <m.div {...reveal} className="lg:col-span-7">
          <SectionHeader
            id="contact-title"
            kicker="Contact"
            title={
              <>
                Let&rsquo;s <span className="font-serif text-[1.08em] font-normal italic tracking-[-0.01em]">talk</span>
              </>
            }
            intro={`${person.availability}.`}
          />
          {/* CopyEmail renders its address small for the hero; here it is the closing call, so it is set large. */}
          <div className="mt-10 [&_a]:break-all [&_a]:text-[0.9375rem] [&_a]:text-fg sm:[&_a]:text-2xl">
            <CopyEmail email={person.email} />
          </div>
          <ul className="mt-8 flex flex-wrap gap-3">
            {PROFILES.map(([name, href]) => (
              <li key={name}>
                <a href={href} target="_blank" rel="noopener noreferrer" className={buttonClass('secondary', 'md')}>
                  {name} <span className="sr-only">profile of {person.name} (opens in a new tab)</span>
                  <ExternalLink aria-hidden className="size-3.5 text-muted" />
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-12 border-t border-line pt-10">
            <h3 className={label}>Or send a message</h3>
            <div className="mt-5">
              <ContactForm email={person.email} />
            </div>
          </div>
        </m.div>

        <m.div {...reveal} className="lg:col-span-5 lg:pt-10">
          <h3 className={label}>Download a CV</h3>
          <ul className="mt-4 border-t border-line">
            {cvs.map((cv) => (
              <li key={cv.file} className="border-b border-line">
                <a
                  href={cv.file}
                  download
                  data-goatcounter-click={`cv-${cv.lens}`}
                  className="group flex items-center gap-4 rounded-sm py-4 transition-colors hover:bg-surface sm:px-2"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium">{cv.label} CV</span>
                    {cv.lens === lens && (
                      <span className="mt-0.5 block font-mono text-xs text-muted">
                        <span className="sr-only">, </span>Recommended for this view
                      </span>
                    )}
                  </span>
                  <span className="font-mono text-xs text-muted">PDF</span>
                  <Download aria-hidden className="size-4 text-muted transition-colors group-hover:text-fg" />
                </a>
              </li>
            ))}
          </ul>
        </m.div>
      </Container>
    </section>
  )
}
