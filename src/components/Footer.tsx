import React from 'react';
import { COMMUNITY_LINKS } from '../data/community';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <footer id="contato" className="footer" role="contentinfo">
      <div className="container footer__inner">
        <a
          className="brand brand--footer"
          href="/"
          onClick={(e) => handleNav(e, '/')}
          aria-label="UXBrasília — Voltar à página inicial"
        >
          <img src="/assets/logo-ux.svg" alt="UXBrasília" />
          <p id="footer-text">
            A comunidade onde o design é coletivo <br /> e a experiência é compartilhada.
          </p>
        </a>

        <div className="footer__cols">
          <div className="footer__col">
            <h4>Comunidade</h4>
            <ul>
              <li>
                <a href="/" onClick={(e) => handleNav(e, '/')}>
                  Página inicial
                </a>
              </li>
              <li>
                <a href="/#eventos" onClick={(e) => handleNav(e, '/#eventos')}>
                  Eventos
                </a>
              </li>
              <li>
                <a href="/blog" onClick={(e) => handleNav(e, '/blog')}>
                  Blog
                </a>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h4>Participe</h4>
            <ul>
              <li>
                <a href={COMMUNITY_LINKS.whatsapp} target="_blank" rel="noopener noreferrer">
                  Entrar no WhatsApp
                </a>
              </li>
              <li>
                <a href="/contato?assunto=palestra" onClick={(e) => handleNav(e, '/contato?assunto=palestra')}>
                  Quero palestrar
                </a>
              </li>
              <li>
                <a href="/contato?assunto=parceria" onClick={(e) => handleNav(e, '/contato?assunto=parceria')}>
                  Seja parceiro
                </a>
              </li>
              <li>
                <a href="/contato" onClick={(e) => handleNav(e, '/contato')}>
                  Contato
                </a>
              </li>
            </ul>
          </div>

          <div className="footer__col">
            <h4>Nossas redes</h4>
            <ul>
              <li>
                <a href={COMMUNITY_LINKS.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram
                </a>
              </li>
              <li>
                <a href={COMMUNITY_LINKS.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a href={COMMUNITY_LINKS.youtube} target="_blank" rel="noopener noreferrer">
                  YouTube
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="footer__copy">
        <div className="container">
          © 2027 UXBrasília. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
};
