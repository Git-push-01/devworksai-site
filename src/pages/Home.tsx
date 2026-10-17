import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ContactCTA from '../components/ContactCTA';
import { ButtonLink, Container, Reveal, SectionHead } from '../components/ui';

const practices = [
  {
    to: '/web',
    index: '01',
    title: 'Engineering & web',
    desc: 'Fast, modern websites and storefronts, built and integrated with the tools your team already uses.',
    tags: ['AI workflows', 'Systems integration', 'React'],
  },
  {
    to: '/pharma',
    index: '02',
    title: 'AI for pharma',
    desc: 'AI workflows for regulated teams, starting with pharmacovigilance and drug safety operations.',
    tags: ['Pharmacovigilance', 'Human review', 'Audit trail'],
  },
];

const phases = [
  { label: 'Implement', text: 'AI-assisted pipelines scoped to your codebase.' },
  { label: 'Enable', text: 'Playbooks, standards and guardrails your team adopts.' },
  { label: 'Automate', text: 'Reliable systems that connect your APIs and data.' },
];

const principles = [
  {
    title: 'Practical over theoretical',
    text: 'We build working systems, not pitch decks about working systems.',
  },
  {
    title: 'Clarity over complexity',
    text: 'Solutions should be understandable by the team that inherits them.',
  },
  {
    title: 'Structure that scales',
    text: 'Moving fast matters, but not at the cost of the codebase six months from now.',
  },
  {
    title: 'Delivery over promises',
    text: 'The work speaks. We’d rather show results than talk about capabilities.',
  },
];

export default function Home() {
  return (
    <>
      <section className="border-b border-rule">
        <Container className="pb-16 pt-20 md:pb-24 md:pt-32">
          <Reveal>
            <p className="label">AI-first software engineering</p>
            <h1 className="display mt-8 max-w-5xl text-[3.5rem] sm:text-[5rem] md:text-[8rem]">
              Practical AI, <em>engineered to ship.</em>
            </h1>
          </Reveal>
          <Reveal delay={120} className="mt-10 grid gap-10 md:grid-cols-12">
            <p className="max-w-xl text-xl leading-relaxed text-ink-2 md:col-span-6">
              DevWorks AI helps teams implement practical AI workflows, automation systems, and
              engineering infrastructure, grounded in real implementation, not hype.
            </p>
            <div className="flex flex-wrap items-start gap-4 md:col-span-6 md:justify-end">
              <ButtonLink to="/#contact">Start a conversation</ButtonLink>
              <ButtonLink to="/#practice" variant="outline">
                Explore the practice
              </ButtonLink>
            </div>
          </Reveal>
        </Container>

        <Container>
          <ul className="grid border-t border-rule md:grid-cols-3">
            {phases.map((p, i) => (
              <li
                key={p.label}
                className="border-b border-rule py-7 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0"
              >
                <p className="label">
                  <span className="text-accent">0{i + 1}</span>
                  <span className="mx-2 text-rule">/</span>
                  {p.label}
                </p>
                <p className="mt-3 text-ink-2">{p.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="practice" className="py-24 md:py-36">
        <Container>
          <SectionHead index="01" label="Practice" title={<>Two ways we <em>work with you</em></>}>
            Every engagement starts with understanding your actual problem, not selling you a solution
            looking for one.
          </SectionHead>

          <div className="border-t border-ink">
            {practices.map((p) => (
              <Reveal key={p.to}>
                <Link
                  to={p.to}
                  className="group grid gap-6 border-b border-rule py-10 transition-colors hover:bg-paper-2 md:grid-cols-12 md:gap-10 md:px-6 md:py-14"
                >
                  <span className="font-mono text-sm text-accent md:col-span-1">{p.index}</span>
                  <div className="md:col-span-6">
                    <h3 className="display text-[2.5rem] md:text-[4rem]">{p.title}</h3>
                  </div>
                  <div className="md:col-span-4">
                    <p className="text-ink-2">{p.desc}</p>
                    <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1">
                      {p.tags.map((t) => (
                        <li key={t} className="label">
                          {t}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <ArrowUpRight
                    aria-hidden
                    size={28}
                    className="hidden self-start justify-self-end text-ink-2 transition-all group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-accent md:col-span-1 md:block"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="approach" className="bg-paper-2 py-24 md:py-36">
        <Container>
          <SectionHead index="02" label="Approach" title={<>Built by an engineer, <em>for engineering teams</em></>}>
            Most teams struggling with AI adoption don&rsquo;t have a technology problem, they have a
            systems problem. The tools exist. What&rsquo;s missing is the structure to use them well.
          </SectionHead>

          <ul className="grid border-t border-ink md:grid-cols-2">
            {principles.map((p, i) => (
              <Reveal
                as="li"
                key={p.title}
                delay={(i % 2) * 80}
                className="grid gap-3 border-b border-rule py-8 md:grid-cols-[3rem_1fr] md:odd:pr-12 md:even:pl-12"
              >
                <span className="font-mono text-sm text-accent">0{i + 1}</span>
                <div>
                  <h3 className="display text-3xl">{p.title}</h3>
                  <p className="mt-3 text-ink-2">{p.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
