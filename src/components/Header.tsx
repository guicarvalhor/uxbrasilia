import React, { useState, useEffect } from 'react';
import { COMMUNITY_LINKS } from '../data/community';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ currentPath, onNavigate }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const normalizedPath = currentPath.split('?')[0].split('#')[0];
  const isHome =
    normalizedPath === '/' || normalizedPath === '/index.html' || normalizedPath === '';

  const navLinks = [
    ...(!isHome ? [{ href: '/', label: 'Início' }] : []),
    { href: '/#eventos', label: 'Eventos' },
    { href: '/blog', label: 'Blog' },
    { href: '/contato', label: 'Contato' },
  ];

  useEffect(() => {
    if (isMenuOpen) {
      document.body.classList.add('no-scroll');
    } else {
      document.body.classList.remove('no-scroll');
    }
    return () => {
      document.body.classList.remove('no-scroll');
    };
  }, [isMenuOpen]);

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    onNavigate(href);
  };

  const isActive = (href: string) => {
    if (href.startsWith('/#')) {
      return false;
    }
    if (href === '/') {
      return isHome;
    }
    return (
      currentPath === href ||
      currentPath.startsWith(href + '/') ||
      currentPath.startsWith(href + '?')
    );
  };

  return (
    <header
      className={`nav ${isMenuOpen ? 'nav--open' : ''}`}
      id="top-nav"
      role="banner"
      aria-label="Navegação principal"
    >
      <div className="container nav__inner">
        {/* Zone 1: Brand */}
        <a
          className="brand"
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          aria-label="UXBrasília — Página inicial"
        >
          <img src="/assets/logo-ux.svg" alt="UX Brasília" />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="nav__links" id="menu-links" aria-label="Links do site">
          {isHome && (
            <a
              href="/"
              className="nav__mobile-home nav__link--active"
              onClick={(e) => handleLinkClick(e, '/')}
            >
              Início
            </a>
          )}
          {navLinks.map((link) => {
            const active = isActive(link.href);
            return (
              <a
                key={link.href}
                href={link.href}
                id={active ? 'active' : undefined}
                className={active ? 'nav__link--active' : undefined}
                onClick={(e) => handleLinkClick(e, link.href)}
              >
                {link.label}
              </a>
            );
          })}

          <a
            href={COMMUNITY_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="nav__mobile-cta"
            onClick={() => setIsMenuOpen(false)}
          >
            Entrar no WhatsApp
          </a>
        </nav>

        {/* Zone 3: Single primary CTA + mobile toggle */}
        <div className="nav__actions">
          <a
            href={COMMUNITY_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="nav__cta"
          >
            Entrar no WhatsApp
          </a>

          <button
            className="menu-toggle"
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMenuOpen}
            aria-controls="menu-links"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            type="button"
          >
            <svg
              className="menu-icon"
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {isMenuOpen ? (
                <path className="close-lines" d="M18 6L6 18M6 6l12 12" />
              ) : (
                <path className="hamburger-lines" d="M3 12h18M3 6h18M3 18h18" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};
