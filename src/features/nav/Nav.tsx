import { Link } from 'gatsby';
import { useEffect, useState } from 'react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import IconHex from '@/components/icons/hex';
import IconLogo from '@/components/icons/logo';
import usePrefersReducedMotion from '@/hooks/usePrefersReducedMotion';
import useScrollDirection from '@/hooks/useScrollDirection';
import { navLinks, resumeUrl } from '@/lib/config';
import { loaderDelay } from '@/lib/utils';
import Menu from './Menu';
import { StyledHeader, StyledLinks, StyledNav } from './nav.styles';

const LogoMark = () => (
  <>
    <div className="hex-container">
      <IconHex />
    </div>
    <div className="logo-container">
      <IconLogo />
    </div>
  </>
);

const Logo = ({ isHome }: { readonly isHome: boolean }) => (
  <div className="logo">
    {isHome ? (
      <a href="/" aria-label="home">
        <LogoMark />
      </a>
    ) : (
      <Link to="/" aria-label="home">
        <LogoMark />
      </Link>
    )}
  </div>
);

const ResumeLink = () => (
  <a className="resume-button" href={resumeUrl} target="_blank" rel="noopener noreferrer">
    Resume
  </a>
);

interface NavProps {
  readonly isHome: boolean;
}

const Nav = ({ isHome }: NavProps) => {
  const [isMounted, setIsMounted] = useState(!isHome);
  const scrollDirection = useScrollDirection({ initialDirection: 'down' });
  const [scrolledToTop, setScrolledToTop] = useState(true);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolledToTop(window.scrollY < 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }
    const timeout = setTimeout(() => {
      setIsMounted(true);
    }, 100);
    return () => {
      clearTimeout(timeout);
    };
  }, [prefersReducedMotion]);

  const timeout = isHome ? loaderDelay : 0;
  const fadeClass = isHome ? 'fade' : '';
  const fadeDownClass = isHome ? 'fadedown' : '';

  return (
    <StyledHeader $scrollDirection={scrollDirection} $scrolledToTop={scrolledToTop}>
      <StyledNav aria-label="Main">
        {prefersReducedMotion ? (
          <>
            <Logo isHome={isHome} />
            <StyledLinks>
              <ol>
                {navLinks.map(({ url, name }) => (
                  <li key={url}>
                    <Link to={url}>{name}</Link>
                  </li>
                ))}
              </ol>
              <div>
                <ResumeLink />
              </div>
            </StyledLinks>
            <Menu />
          </>
        ) : (
          <>
            <TransitionGroup component={null}>
              {isMounted && (
                <CSSTransition classNames={fadeClass} timeout={timeout}>
                  <Logo isHome={isHome} />
                </CSSTransition>
              )}
            </TransitionGroup>

            <StyledLinks>
              <ol>
                <TransitionGroup component={null}>
                  {isMounted &&
                    navLinks.map(({ url, name }, i) => (
                      <CSSTransition key={url} classNames={fadeDownClass} timeout={timeout}>
                        <li style={{ transitionDelay: `${String(isHome ? i * 100 : 0)}ms` }}>
                          <Link to={url}>{name}</Link>
                        </li>
                      </CSSTransition>
                    ))}
                </TransitionGroup>
              </ol>

              <TransitionGroup component={null}>
                {isMounted && (
                  <CSSTransition classNames={fadeDownClass} timeout={timeout}>
                    <div
                      style={{
                        transitionDelay: `${String(isHome ? navLinks.length * 100 : 0)}ms`,
                      }}>
                      <ResumeLink />
                    </div>
                  </CSSTransition>
                )}
              </TransitionGroup>
            </StyledLinks>

            <TransitionGroup component={null}>
              {isMounted && (
                <CSSTransition classNames={fadeClass} timeout={timeout}>
                  <Menu />
                </CSSTransition>
              )}
            </TransitionGroup>
          </>
        )}
      </StyledNav>
    </StyledHeader>
  );
};

export default Nav;
