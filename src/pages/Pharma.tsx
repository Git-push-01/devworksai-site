import { Link } from 'react-router-dom';
import ContactCTA from '../components/ContactCTA';
import PharmaChat from '../components/PharmaChat';
import { ButtonLink, Container, Reveal, SectionHead } from '../components/ui';

// Draft copy; to be refined in the messaging pass.
const steps = [
  {
    title: 'Case intake',
    desc: 'Extract and structure adverse event reports from emails, PDFs, and forms.',
  },
  {
    title: 'Triage & coding',
    desc: 'Suggest seriousness, causality, and MedDRA terms for human review.',
  },
  {
    title: 'Narratives & reporting',
    desc: 'Draft case narratives and regulatory submissions with a full audit trail.',
  },
];

const assurances = ['Human review at every decision', 'Cited sources', 'Full audit trail'];

export default function Pharma() {
  return (
    <>
      <section className="border-b border-rule">
        <Container className="pb-16 pt-20 md:pb-24 md:pt-32">
          <Reveal>
            <p className="label">AI for pharma</p>
            <h1 className="display mt-8 max-w-5xl text-[3.25rem] sm:text-[4.5rem] md:text-[7rem]">
              AI workflows for <em>pharmacovigilance.</em>
            </h1>
          </Reveal>
          <Reveal delay={120} className="mt-10 grid gap-10 md:grid-cols-12">
            <p className="max-w-xl text-xl leading-relaxed text-ink-2 md:col-span-6">
              Faster, more consistent drug safety operations with AI that keeps people in the loop.
            </p>
            <div className="flex flex-wrap items-start gap-4 md:col-span-6 md:justify-end">
              <ButtonLink to="/pharma#contact">Get in touch</ButtonLink>
              <ButtonLink to="/pharma#demo" variant="outline">
                Try the demo
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
        <Container>
          <ul className="grid border-t border-rule md:grid-cols-3">
            {assurances.map((a) => (
              <li
                key={a}
                className="border-b border-rule py-5 font-mono text-xs uppercase tracking-wider text-ink-2 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0"
              >
                {a}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="workflow" className="py-24 md:py-36">
        <Container>
          <SectionHead index="01" label="Workflow" title={<>Where AI <em>fits in</em></>} />
          <ol className="grid border-t border-ink md:grid-cols-3">
            {steps.map((s, i) => (
              <Reveal
                as="li"
                key={s.title}
                delay={i * 80}
                className="border-b border-rule py-10 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
              >
                <span className="display text-7xl text-accent">0{i + 1}</span>
                <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
                <p className="mt-3 text-ink-2">{s.desc}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section id="demo" className="bg-paper-2 py-24 md:py-36">
        <Container>
          <SectionHead index="02" label="Live demo" title={<>Inspection readiness <em>assistant</em></>}>
            Ask whether a process is required by FDA or ICH pharmacovigilance rules. Answers cite the
            source and include a suggested response for the inspector.
          </SectionHead>
          <PharmaChat />
        </Container>
      </section>

      <div className="border-t border-rule py-6 text-center text-sm text-ink-2">
        Looking for web or engineering work?{' '}
        <Link to="/web" className="border-b border-ink text-ink hover:border-accent hover:text-accent">
          See our engineering practice
        </Link>
      </div>

      <ContactCTA />
    </>
  );
}
