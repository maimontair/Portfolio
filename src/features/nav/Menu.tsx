import { Link } from 'gatsby';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Helmet } from 'react-helmet';
import useOnClickOutside from '@/hooks/useOnClickOutside';
import { navLinks, resumeUrl } from '@/lib/config';
import { KEY_CODES } from '@/lib/utils';
import { StyledHamburgerButton, StyledMenu, StyledSidebar } from './menu.styles';

const MOBILE_BREAKPOINT = 768;

/** Mobile menu: a button that opens a side panel of links, with focus kept inside while open. */
const Menu = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  useOnClickOutside(wrapperRef, closeMenu);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > MOBILE_BREAKPOINT) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('resize', onResize);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      return undefined;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === KEY_CODES.ESCAPE) {
        setMenuOpen(false);
        buttonRef.current?.focus();
        return;
      }
      if (e.key !== KEY_CODES.TAB) {
        return;
      }
      const links = Array.from(navRef.current?.querySelectorAll('a') ?? []);
      const focusables = [buttonRef.current, ...links].filter(el => el !== null);
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <StyledMenu>
      <Helmet>
        <body className={menuOpen ? 'blur' : ''} />
      </Helmet>

      <div ref={wrapperRef}>
        <StyledHamburgerButton
          type="button"
          onClick={() => {
            setMenuOpen(open => !open);
          }}
          $menuOpen={menuOpen}
          ref={buttonRef}
          aria-label="Menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu">
          <div className="ham-box">
            <div className="ham-box-inner" />
          </div>
        </StyledHamburgerButton>

        <StyledSidebar id="mobile-menu" $menuOpen={menuOpen} aria-hidden={!menuOpen}>
          <nav ref={navRef} aria-label="Mobile">
            <ol>
              {navLinks.map(({ url, name }) => (
                <li key={url}>
                  <Link to={url} onClick={closeMenu}>
                    {name}
                  </Link>
                </li>
              ))}
            </ol>

            <a href={resumeUrl} className="resume-link">
              Resume
            </a>
          </nav>
        </StyledSidebar>
      </div>
    </StyledMenu>
  );
};

export default Menu;
