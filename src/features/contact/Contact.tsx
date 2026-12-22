import { useRef } from 'react';
import styled from 'styled-components';
import useReveal from '@/hooks/useReveal';
import { email } from '@/lib/config';

const StyledContactSection = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  max-width: 600px;
  margin: 0 auto;
  /* Extra room at the bottom so the last section doesn't sit on the footer. */
  padding-bottom: 140px;
  text-align: center;

  @media (max-width: 768px) {
    padding-bottom: 100px;
  }

  .overline {
    display: block;
    margin-bottom: 20px;
    color: var(--accent);
    font-family: var(--font-mono);
    font-size: var(--fz-md);
    font-weight: 400;

    &:before {
      bottom: 0;
      font-size: var(--fz-sm);
    }

    &:after {
      display: none;
    }
  }

  .title {
    font-size: clamp(40px, 5vw, 60px);
  }

  .email-link {
    ${({ theme }) => theme.mixins.bigButton};
    margin-top: 50px;
  }
`;

const Contact = () => {
  const revealContainer = useRef<HTMLElement>(null);
  useReveal(revealContainer);

  return (
    <StyledContactSection id="contact" ref={revealContainer}>
      <h2 className="numbered-heading overline">What’s Next?</h2>

      <h2 className="title">Get In Touch</h2>

      <p>
        I'm currently open to senior and mid-level backend or full-stack engineering roles on
        established teams. Whether you have an opportunity or just want to talk shop, my inbox is
        always open.
      </p>

      <a className="email-link" href={`mailto:${email}`}>
        Say Hello
      </a>
    </StyledContactSection>
  );
};

export default Contact;
