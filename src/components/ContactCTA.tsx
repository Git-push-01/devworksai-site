import { SITE } from '../constants';
import { ButtonLink, Container, Reveal } from './ui';

const engagements = ['Consulting', 'Contract', 'Fractional', 'AI builds'];

export default function ContactCTA() {
  return (
    <section id="contact" className="border-t border-rule bg-paper-2">
      <Container className="py-24 md:py-36">
        <Reveal>
          <p className="label">Start a conversation</p>
          <h2 className="display mt-6 max-w-4xl text-[3rem] md:text-[6rem]">
            Let&rsquo;s build something that <em>actually works.</em>
          </h2>
        </Reveal>

        <Reveal delay={100} className="mt-10 grid gap-10 md:grid-cols-12">
          <p className="max-w-xl text-lg text-ink-2 md:col-span-6">
            Whether you need a full engagement or just a second opinion on your AI workflow, the first
            conversation is always free.
          </p>
          <div className="flex flex-wrap items-start gap-4 md:col-span-6 md:justify-end">
            <ButtonLink href={`mailto:${SITE.email}`}>{SITE.email}</ButtonLink>
          </div>
        </Reveal>

        <ul className="mt-20 grid grid-cols-2 border-t border-rule pt-6 md:grid-cols-4">
          {engagements.map((e) => (
            <li key={e} className="label">
              {e}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
