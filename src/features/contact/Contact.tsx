import { useRef } from 'react';
import styled from 'styled-components';
import useReveal from '@/hooks/useReveal';
import { email } from '@/lib/config';

const StyledContactSection = styled.section`
  /* Extra room at the bottom so the last section doesn't sit on the footer. */
  padding-bottom: 140px;

  @media (max-width: 768px) {
    padding-bottom: 100px;
  }

  p {
    max-width: 560px;
  }

  .email-link {
    ${({ theme }) => theme.mixins.bigButton};
    margin-top: 32px;
  }
`;

const Contact = () => {
  const revealContainer = useRef<HTMLElement>(null);
  useReveal(revealContainer);

  return (
    <StyledContactSection id="contact" ref={revealContainer}>
      <h2 className="section-heading">Get In Touch</h2>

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
