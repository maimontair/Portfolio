import { useEffect, useState } from 'react';
import { CSSTransition, TransitionGroup } from 'react-transition-group';
import styled from 'styled-components';
import usePrefersReducedMotion from '@/hooks/usePrefersReducedMotion';
import { email } from '@/lib/config';
import { loaderDelay, navDelay } from '@/lib/utils';

const StyledHeroSection = styled.section`
  ${({ theme }) => theme.mixins.flexCenter};
  flex-direction: column;
  align-items: flex-start;
  /* The hero owns the first screen; About starts below the fold. */
  min-height: 100svh;
  padding: var(--nav-height) 0 40px;

  @media (max-height: 700px) and (min-width: 700px), (max-width: 360px) {
    height: auto;
    padding-top: var(--nav-height);
  }

  .hero-intro {
    margin: 0 0 30px 4px;
    color: var(--accent);
    font-family: var(--font-mono);
    font-size: clamp(var(--fz-sm), 5vw, var(--fz-md));
    font-weight: 400;

    @media (max-width: 480px) {
      margin: 0 0 20px 2px;
    }
  }

  .hero-tagline {
    margin: 5px 0 0;
    font-weight: 600;
    color: var(--text-muted);
    line-height: 1.1;
  }

  p:not(.hero-intro):not(.hero-tagline) {
    margin: 28px 0 0;
    max-width: 600px;
    font-size: var(--fz-xl);
    line-height: 1.5;

    @media (max-width: 480px) {
      font-size: var(--fz-lg);
    }
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 44px;
  }

  .email-link {
    ${({ theme }) => theme.mixins.bigButton};
  }

  .work-link {
    ${({ theme }) => theme.mixins.ghostButton};
  }
`;

const Hero = () => {
  const [isMounted, setIsMounted] = useState(false);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }

    const timeout = setTimeout(() => {
      setIsMounted(true);
    }, navDelay);
    return () => {
      clearTimeout(timeout);
    };
  }, [prefersReducedMotion]);

  const one = <p className="hero-intro">Hi, my name is</p>;
  const two = <h1 className="big-heading">Tair Larson.</h1>;
  const three = <p className="big-heading hero-tagline">I build reliable systems at scale.</p>;
  const four = (
    <>
      <p>
        I’m a full-stack software engineer specializing in backend infrastructure, async pipelines,
        and AI-powered products. Currently building Excerra Studio, an AI platform that transforms
        long-form content into marketing assets for small businesses.
      </p>
    </>
  );

  const five = (
    <div className="hero-actions">
      <a className="email-link" href={`mailto:${email}`}>
        Say hello
      </a>
      <a className="work-link" href="#jobs">
        See my experience
      </a>
    </div>
  );

  const items = [one, two, three, four, five];

  return (
    <StyledHeroSection>
      {prefersReducedMotion ? (
        <>
          {items.map((item, i) => (
            <div key={i}>{item}</div>
          ))}
        </>
      ) : (
        <TransitionGroup component={null}>
          {isMounted &&
            items.map((item, i) => (
              <CSSTransition key={i} classNames="fadeup" timeout={loaderDelay}>
                <div style={{ transitionDelay: `${String((i + 1) * 100)}ms` }}>{item}</div>
              </CSSTransition>
            ))}
        </TransitionGroup>
      )}
    </StyledHeroSection>
  );
};

export default Hero;
