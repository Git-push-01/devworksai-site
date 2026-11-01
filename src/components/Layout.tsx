import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import ContactCTA from './ContactCTA';

export default function Layout() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Outlet />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
}
