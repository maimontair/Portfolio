import type { PageProps } from 'gatsby';
import styled from 'styled-components';
import Layout from '@/app/Layout';
import About from '@/features/about/About';
import Contact from '@/features/contact/Contact';
import Hero from '@/features/hero/Hero';
import Jobs from '@/features/jobs/Jobs';

const StyledMainContainer = styled.main`
  counter-reset: section;
`;

const IndexPage = ({ location }: PageProps) => (
  <Layout location={location}>
    <StyledMainContainer className="fillHeight">
      <Hero />
      <About />
      <Jobs />
      <Contact />
    </StyledMainContainer>
  </Layout>
);

export default IndexPage;
