import { useEffect, useState, type ReactNode } from 'react';
import styled, { ThemeProvider } from 'styled-components';
import Footer from '@/features/footer/Footer';
import Loader from '@/features/loader/Loader';
import Nav from '@/features/nav/Nav';
import Email from '@/features/side/Email';
import Social from '@/features/side/Social';
import GlobalStyle from '@/styles/GlobalStyle';
import theme from '@/styles/theme';
import ErrorBoundary from './ErrorBoundary';
import Head from './Head';

const StyledContent = styled.div`
  display: flex;
  flex-direction: column;
  min-height: 100vh;
`;

// Opens links to other sites in a new tab, safely.
const markExternalLinks = () => {
  document.querySelectorAll('a').forEach(link => {
    if (link.host && link.host !== window.location.host) {
      link.setAttribute('rel', 'noopener noreferrer');
      link.setAttribute('target', '_blank');
    }
  });
};

interface LayoutProps {
  readonly children: ReactNode;
  readonly location: { readonly pathname: string; readonly hash: string };
  readonly title?: string;
}

const Layout = ({ children, location, title }: LayoutProps) => {
  const isHome = location.pathname === '/';
  const [isLoading, setIsLoading] = useState(isHome);

  useEffect(() => {
    if (isLoading) {
      return;
    }
    if (location.hash) {
      const id = location.hash.substring(1);
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) {
          el.scrollIntoView();
          el.focus();
        }
      }, 0);
    }
    markExternalLinks();
  }, [isLoading, location.hash]);

  return (
    <>
      <Head pathname={location.pathname} {...(title ? { title } : {})} />

      <div id="root">
        <ThemeProvider theme={theme}>
          <GlobalStyle />

          <a className="skip-to-content" href="#content">
            Skip to Content
          </a>

          <ErrorBoundary>
            {isLoading && isHome ? (
              <Loader
                finishLoading={() => {
                  setIsLoading(false);
                }}
              />
            ) : (
              <StyledContent>
                <Nav isHome={isHome} />
                <Social isHome={isHome} />
                <Email isHome={isHome} />

                <div id="content">
                  {children}
                  <Footer />
                </div>
              </StyledContent>
            )}
          </ErrorBoundary>
        </ThemeProvider>
      </div>
    </>
  );
};

export default Layout;
