import { Link } from 'react-router-dom';
import { Container } from '../components/ui';
import { PageMetadata } from '../seo';

export default function NotFound() {
  return (
    <>
      <PageMetadata page="notFound" />
      <section className="py-24 md:py-36">
        <Container>
          <p className="label text-accent">404 / Not found</p>
          <h1 className="display mt-6 text-5xl md:text-7xl">This page isn&rsquo;t here.</h1>
          <p className="mt-6 max-w-xl text-lg text-ink-2">
            The address may have changed, or the page may no longer exist.
          </p>
          <Link className="mt-8 inline-block text-accent underline" to="/">
            Return to the homepage
          </Link>
        </Container>
      </section>
    </>
  );
}
