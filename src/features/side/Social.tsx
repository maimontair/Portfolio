import styled from 'styled-components';
import Icon from '@/components/icons/Icon';
import { socialMedia } from '@/lib/config';
import Side from './Side';

const StyledSocialList = styled.ul`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin: 0;
  padding: 0;
  list-style: none;

  &:after {
    content: '';
    display: block;
    width: 1px;
    height: 90px;
    margin: 0 auto;
    background-color: var(--light-slate);
  }

  li {
    &:last-of-type {
      margin-bottom: 20px;
    }

    a {
      padding: 10px;

      &:hover,
      &:focus {
        transform: translateY(-3px);
      }

      svg {
        width: 20px;
        height: 20px;
      }
    }
  }
`;

const Social = ({ isHome }: { readonly isHome: boolean }) => (
  <Side isHome={isHome} orientation="left">
    <StyledSocialList>
      {socialMedia.map(({ url, name, label }) => (
        <li key={url}>
          <a href={url} aria-label={label} target="_blank" rel="noopener noreferrer">
            <Icon name={name} />
          </a>
        </li>
      ))}
    </StyledSocialList>
  </Side>
);

export default Social;
