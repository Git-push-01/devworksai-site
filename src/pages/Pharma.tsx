import { lazy, Suspense } from 'react';
import MockPharmaChat from '../components/MockPharmaChat';
import { Container, PageHero, Reveal, SectionHead, TextLink } from '../components/ui';
import { pad2 } from '../lib/pad2';
import { PageMetadata } from '../seo';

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

const assurances = ['Human review', 'Public-source approach', 'Mock demonstrations'];
const SocialMonitorDemo = lazy(() => import('../components/SocialMonitorDemo'));

export default function Pharma() {
  return (
    <>
      <PageMetadata page="pharma" />
      <section className="border-b border-rule">
        <PageHero
          label="AI for pharma"
          title={<>AI workflows for <em className="break-words">pharmacovigilance.</em></>}
          lead="Faster, more consistent drug safety operations with AI that keeps people in the loop."
          primary={{ to: '/pharma#contact', label: 'Get in touch' }}
          secondary={{ to: '/pharma#demo', label: 'Try the demo' }}
        />
        <Container>
          <ul className="grid border-t border-rule md:grid-cols-3">
            {assurances.map((a) => (
              <li key={a} className="col-cell label py-5">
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
                className="col-cell py-10"
              >
                <span className="display text-7xl text-accent">{pad2(i)}</span>
                <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
                <p className="mt-3 text-ink-2">{s.desc}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section id="demo" className="bg-paper-2 py-24 md:py-36">
        <Container>
          <SectionHead index="02" label="Mock demo" title={<>Inspection readiness <em>assistant</em></>}>
            Explore a simulated inspection-readiness conversation using fixed examples.
          </SectionHead>
          <MockPharmaChat />
          <div className="mt-8">
            <TextLink to="/pharma#social-monitoring">Explore the social monitoring mock dashboard</TextLink>
          </div>
        </Container>
      </section>

      <section id="social-monitoring" className="py-24 md:py-36">
        <Container>
          <SectionHead index="03" label="Mock demo" title={<>Social safety <em>monitoring</em></>}>
            Explore an illustrative dashboard for reviewing potential safety mentions on sponsored posts.
          </SectionHead>
          <Suspense fallback={<p>Loading mock dashboard…</p>}>
            <SocialMonitorDemo />
          </Suspense>
        </Container>
      </section>

      <div className="border-t border-rule py-6 text-center text-sm text-ink-2">
        Looking for web or engineering work?{' '}
        <TextLink to="/web">See our engineering practice</TextLink>
      </div>

    </>
  );
}
