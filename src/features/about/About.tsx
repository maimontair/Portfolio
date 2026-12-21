import { useRef } from 'react';
import { StaticImage } from 'gatsby-plugin-image';
import styled from 'styled-components';
import useReveal from '@/hooks/useReveal';

const StyledAboutSection = styled.section`
  max-width: 900px;

  .inner {
    display: grid;
    grid-template-columns: 3fr 2fr;
    grid-gap: 50px;

    @media (max-width: 768px) {
      display: block;
    }
  }
`;
const StyledText = styled.div`
  ul.skills-list {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    padding: 0;
    margin: 20px 0 0 0;
    list-style: none;

    li {
      padding: 6px 12px;
      border: 1px solid var(--border);
      border-radius: 999px;
      background-color: var(--surface);
      color: var(--text-soft);
      font-family: var(--font-mono);
      font-size: var(--fz-xs);
    }
  }
`;
const StyledPic = styled.div`
  position: relative;
  max-width: 300px;

  @media (max-width: 768px) {
    margin: 50px auto 0;
    width: 70%;
  }

  .wrapper {
    display: block;
    position: relative;
    width: 100%;
    overflow: hidden;
    border: 1px solid var(--border);
    border-radius: 12px;
    box-shadow: 0 20px 40px -20px var(--shadow);

    .img {
      border-radius: 12px;
      filter: grayscale(20%);
      transition: var(--transition);
    }

    &:hover .img {
      filter: none;
    }
  }
`;

const About = () => {
  const revealContainer = useRef<HTMLElement>(null);
  useReveal(revealContainer);

  const skills = [
    'TypeScript / Node.js',
    'React / Remix',
    'AWS',
    'Terraform & Ansible',
    'LLM Orchestration',
    'PostgreSQL',
  ];
  return (
    <StyledAboutSection id="about" ref={revealContainer}>
      <h2 className="numbered-heading">About Me</h2>

      <div className="inner">
        <StyledText>
          <div>
            <p>
              Hello! My name is Tair (tah-eer). I'm a software engineer with 7+ years of experience
              owning backend systems, cloud infrastructure, and full-stack products across
              telehealth, fintech, and AI products. I care deeply about building things that are
              fault-tolerant, cost-efficient, and easy to understand.
            </p>

            <p>
              These days I'm focused on the intersection of AI and automation. I founded Excerra
              Studio, where I built an async Node.js pipeline that processes 3-hour videos in under
              20 minutes using smart LLM chaining with Claude and GPT-4o.
            </p>

            <p>
              Outside of code, I'm a triathlete, competitive swimmer, and scuba/free diver. I tend
              to approach engineering the same way I approach endurance sport: build the foundation
              right, then push the limits.
            </p>

            <p>Here are a few technologies I’ve been working with recently:</p>
          </div>

          <ul className="skills-list">
            {skills.map(skill => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </StyledText>

        <StyledPic>
          <div className="wrapper">
            <StaticImage
              className="img"
              src="../../images/me.jpeg"
              width={500}
              quality={95}
              formats={['auto', 'webp', 'avif']}
              alt="Headshot"
            />
          </div>
        </StyledPic>
      </div>
    </StyledAboutSection>
  );
};

export default About;
