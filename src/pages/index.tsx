import type { PageProps } from 'gatsby';
import Layout from '@/app/Layout';
import About from '@/features/about/About';
import Contact from '@/features/contact/Contact';
import Hero from '@/features/hero/Hero';
import Jobs from '@/features/jobs/Jobs';

const IndexPage = ({ location }: PageProps) => (
  <Layout location={location}>
    <main className="fillHeight">
      <Hero />
      <About />
      <Jobs />
      <Contact />
    </main>
  </Layout>
);

export default IndexPage;
