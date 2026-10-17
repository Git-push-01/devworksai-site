import {
  BarChart3,
  Blocks,
  ClipboardList,
  Code2,
  GraduationCap,
  Layers,
  Network,
  Workflow,
} from 'lucide-react';
import ContactCTA from '../components/ContactCTA';
import { ButtonLink, Container, Reveal, SectionHead, TextLink } from '../components/ui';

const services = [
  {
    phase: 'Implement',
    title: 'AI workflow design',
    text: "AI-assisted development pipelines, MCP server configurations, and intelligent automation, scoped to your codebase and your team's actual workflow.",
  },
  {
    phase: 'Enable',
    title: 'Engineering enablement',
    text: 'Helping teams adopt AI tooling with structure: coding standard MDs, prompt engineering playbooks, review workflows, and guardrails that keep AI-assisted work reliable.',
  },
  {
    phase: 'Automate',
    title: 'Automation & integration',
    text: 'From build pipelines to data processing, we identify what should be automated and build systems that connect APIs, CMS platforms, and data layers reliably.',
  },
];

const focus = [
  {
    label: 'AI engineering',
    title: 'AI workflow design & implementation',
    text: 'We help engineering teams move from experimenting with AI to shipping with it. That means structured pipelines, MCP server configurations, prompt engineering playbooks, and review workflows, all integrated into how your team actually works, not a separate silo.',
    points: ['Structured pipelines', 'MCP server configuration', 'Prompt playbooks', 'Review workflows'],
  },
  {
    label: 'Systems integration',
    title: 'Systems integration & automation',
    text: 'APIs, CMS platforms, analytics layers, legacy backends: we connect the pieces into systems that work together cleanly. When something should be automated, we build it. When something should be modernized, we plan the migration without the big-bang rewrite.',
    points: ['APIs & CMS platforms', 'Analytics layers', 'Legacy backends', 'Incremental migration'],
  },
];

const capabilities = [
  { icon: Workflow, title: 'AI workflows', text: 'Pipelines that integrate into how your team already works.' },
  { icon: Network, title: 'Systems integration', text: 'APIs, CMS platforms, data layers: connected and reliable.' },
  { icon: ClipboardList, title: 'Engineering playbooks', text: 'Coding standards and practices your team can actually follow.' },
  { icon: Blocks, title: 'Automation', text: 'Less repetition, fewer errors, faster delivery.' },
  { icon: Code2, title: 'Web development', text: 'Modern frontend and full-stack builds using React and contemporary tooling.' },
  { icon: BarChart3, title: 'Analytics & events', text: 'Tag management, custom event layers, and data pipelines that teams trust.' },
  { icon: Layers, title: 'Legacy modernization', text: 'Incremental migration without big-bang rewrites or broken deploys.' },
  { icon: GraduationCap, title: 'Team enablement', text: 'Onboarding, pairing, and knowledge transfer that sticks.' },
];

const work = [
  {
    tags: ['AI workflows', 'MCP', 'Playbooks'],
    title: 'AI-assisted engineering workflows and development playbooks',
    text: 'Designed and deployed AI development pipelines including MCP server configurations, prompt-based code generation workflows, and structured review processes, reducing cycle time while maintaining code quality standards.',
  },
  {
    tags: ['CMS', 'API', 'React'],
    title: 'CMS + API-driven application architecture',
    text: 'Built content-driven web applications integrating headless CMS platforms with modern React frontends, including content modeling, API design, and dynamic rendering pipelines.',
  },
  {
    tags: ['Analytics', 'Events'],
    title: 'Event and data-layer implementation patterns',
    text: 'Implemented analytics and event-driven architectures across complex web applications: tag management, custom event layers, and data pipelines that marketing and product teams actually trust.',
  },
  {
    tags: ['Systems', 'Automation', 'Migration'],
    title: 'Automation and hybrid stack modernization',
    text: 'Connected disparate systems (internal tools, third-party APIs, legacy backends) into automated workflows. Led incremental modernization without big-bang rewrites or broken deploys.',
  },
];

const about = [
  'DevWorks AI was founded on a simple observation: most teams struggling with AI adoption don’t have a technology problem, they have a systems problem. The tools exist. What’s missing is the structure to use them well.',
  'I’m a software engineer with experience spanning frontend development, systems integration, analytics implementation, and modern web architecture. I’ve worked across legacy codebases and greenfield projects, in teams that ship fast and teams that needed help getting unstuck.',
  'What I’ve learned is that the best AI implementations aren’t the most sophisticated, they’re the most practical. An MCP server configured for your actual workflow beats a cutting-edge model that nobody on the team knows how to use. A well-written coding standards document creates more value than another tool subscription.',
  'DevWorks AI exists to bring that kind of thinking (structured, practical, delivery-focused) to teams that want to build with AI without losing their engineering discipline.',
];

export default function WebSite() {
  return (
    <>
      <section className="border-b border-rule">
        <Container className="pb-20 pt-20 md:pb-28 md:pt-32">
          <Reveal>
            <p className="label">Engineering &amp; web</p>
            <h1 className="display mt-8 max-w-5xl text-[3.25rem] sm:text-[4.5rem] md:text-[7rem]">
              Your engineering partner for <em>AI that actually ships.</em>
            </h1>
          </Reveal>
          <Reveal delay={120} className="mt-10 grid gap-10 md:grid-cols-12">
            <p className="max-w-xl text-xl leading-relaxed text-ink-2 md:col-span-6">
              We help teams implement practical AI workflows, automation systems, and engineering
              infrastructure, grounded in real implementation, not hype.
            </p>
            <div className="flex flex-wrap items-start gap-4 md:col-span-6 md:justify-end">
              <ButtonLink to="/web#contact">Let&rsquo;s talk</ButtonLink>
              <ButtonLink to="/web#services" variant="outline">
                Our services
              </ButtonLink>
            </div>
          </Reveal>
        </Container>
      </section>

      <section id="services" className="py-24 md:py-36">
        <Container>
          <SectionHead index="01" label="Services" title={<>What we help <em>you build</em></>}>
            Every engagement starts with understanding your actual problem, not selling you a solution
            looking for one.
          </SectionHead>
          <ul className="grid border-t border-ink md:grid-cols-3">
            {services.map((s, i) => (
              <Reveal
                as="li"
                key={s.title}
                delay={i * 80}
                className="border-b border-rule py-10 md:border-b-0 md:border-r md:px-8 md:first:pl-0 md:last:border-r-0 md:last:pr-0"
              >
                <p className="label text-accent">{s.phase}</p>
                <h3 className="display mt-4 text-4xl">{s.title}</h3>
                <p className="mt-5 text-ink-2">{s.text}</p>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      <section id="focus" className="bg-paper-2 py-24 md:py-36">
        <Container>
          <SectionHead index="02" label="Focus areas" title={<>Deep expertise <em>where it matters</em></>} />
          <div className="border-t border-ink">
            {focus.map((f, i) => (
              <Reveal
                key={f.title}
                className="grid gap-8 border-b border-rule py-12 md:grid-cols-12 md:gap-10 md:py-16"
              >
                <div className="md:col-span-3">
                  <p className="label">
                    <span className="text-accent">0{i + 1}</span>
                    <span className="mx-2 text-rule">/</span>
                    {f.label}
                  </p>
                </div>
                <div className="md:col-span-5">
                  <h3 className="display text-4xl md:text-5xl">{f.title}</h3>
                  <p className="mt-6 text-ink-2">{f.text}</p>
                  <div className="mt-8">
                    <TextLink to="/web#contact">Talk to us</TextLink>
                  </div>
                </div>
                <ul className="md:col-span-3 md:col-start-10">
                  {f.points.map((p) => (
                    <li key={p} className="border-b border-rule py-3 text-[0.9375rem] first:border-t">
                      {p}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section id="capabilities" className="py-24 md:py-36">
        <Container>
          <SectionHead index="03" label="Capabilities" title={<>Everything we <em>bring to the table</em></>}>
            A broad toolkit grounded in practical implementation, not certifications on a wall.
          </SectionHead>
          <ul className="grid border-l border-t border-ink sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((c) => (
              <li key={c.title} className="border-b border-r border-rule p-7 transition-colors hover:bg-paper-2">
                <c.icon size={22} strokeWidth={1.5} aria-hidden className="text-accent" />
                <h3 className="mt-8 text-lg font-semibold">{c.title}</h3>
                <p className="mt-2 text-[0.9375rem] text-ink-2">{c.text}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section id="work" className="bg-paper-2 py-24 md:py-36">
        <Container>
          <SectionHead index="04" label="Case studies" title={<>Real capabilities, <em>real outcomes</em></>}>
            Details kept general to respect client confidentiality. Every example reflects actual
            implementation work.
          </SectionHead>
          <ol className="border-t border-ink">
            {work.map((w, i) => (
              <Reveal
                as="li"
                key={w.title}
                className="grid gap-5 border-b border-rule py-10 md:grid-cols-12 md:gap-10 md:py-12"
              >
                <span className="font-mono text-sm text-accent md:col-span-1">0{i + 1}</span>
                <h3 className="display text-3xl md:col-span-5 md:text-4xl">{w.title}</h3>
                <div className="md:col-span-5 md:col-start-8">
                  <p className="text-ink-2">{w.text}</p>
                  <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-1">
                    {w.tags.map((t) => (
                      <li key={t} className="label">
                        {t}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      <section id="about" className="py-24 md:py-36">
        <Container>
          <SectionHead index="05" label="About" title={<>Built by an engineer, <em>for engineering teams</em></>} />
          <div className="grid gap-6 md:grid-cols-12 md:gap-10">
            <div className="space-y-6 text-lg text-ink-2 md:col-span-7 md:col-start-4">
              {about.map((p, i) => (
                <Reveal key={i}>
                  <p className={i === 0 ? 'text-2xl leading-snug text-ink' : undefined}>{p}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section id="testimonial" className="border-y border-rule bg-paper-2 py-24 md:py-32">
        <Container>
          <Reveal className="mx-auto max-w-4xl">
            <figure>
              <blockquote className="display text-3xl leading-tight md:text-5xl">
                &ldquo;Working with DevWorks AI felt like adding a senior engineer to the team who already
                understood our codebase. The AI workflows they built saved us hours every week, and
                actually got adopted because they fit how we work.&rdquo;
              </blockquote>
              <figcaption className="mt-10 flex items-center gap-4">
                <span className="h-px w-12 bg-accent" aria-hidden />
                <span>
                  <span className="block font-medium">Engineering Lead</span>
                  <span className="label">Series B SaaS company</span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
