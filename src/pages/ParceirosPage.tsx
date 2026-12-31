import React, { useState } from 'react';
import { COMMUNITY_METRICS } from '../data/community';

interface ParceirosPageProps {
  onNavigate: (path: string) => void;
}

const ARARA_COUPON_CODE = 'UXBRASILIA';

const PARTNERSHIP_FORMATS = [
  {
    number: '01',
    title: 'Sede de encontro',
    description:
      'Receba a comunidade no seu escritório ou auditório em Brasília para palestras, workshops e networking presencial.',
  },
  {
    number: '02',
    title: 'Coffee break e apoio de edição',
    description:
      'Viabilize o acolhimento e a estrutura de um encontro, conectando sua marca empregadora a designers do DF.',
  },
  {
    number: '03',
    title: 'Benefícios e bolsas',
    description:
      'Ofereça descontos, licenças ou bolsas educacionais exclusivas para os membros ativos da comunidade.',
  },
];

export const ParceirosPage: React.FC<ParceirosPageProps> = ({ onNavigate }) => {
  const [copiedCoupon, setCopiedCoupon] = useState(false);

  const handleCopyCoupon = async () => {
    try {
      await navigator.clipboard.writeText(ARARA_COUPON_CODE);
      setCopiedCoupon(true);
    } catch {
      const tempInput = document.createElement('input');
      tempInput.value = ARARA_COUPON_CODE;
      document.body.appendChild(tempInput);
      tempInput.select();
      document.execCommand('copy');
      document.body.removeChild(tempInput);
      setCopiedCoupon(true);
    }
    window.setTimeout(() => setCopiedCoupon(false), 2600);
  };

  const handlePartnerContact = (e: React.MouseEvent) => {
    e.preventDefault();
    onNavigate('/contato?assunto=parceria');
  };

  return (
    <main className="partners-page">
      {/* HERO */}
      <section id="hero-parceiros" className="hero hero--subpage">
        <div className="hero__bg" aria-hidden="true">
          <div className="rings rings--1"></div>
          <div className="rings rings--2"></div>
          <div className="rings rings--3"></div>
          <div className="rings rings--4"></div>
          <div className="rings rings--5"></div>
        </div>

        <div className="container hero__content">
          <h1 className="hero__title">Parceiros &amp; Benefícios</h1>
          <p className="hero__desc">
            Empresas e escolas que fortalecem o ecossistema de design em Brasília com descontos exclusivos, estrutura e apoio aos encontros da comunidade.
          </p>
          <div className="hero__cta">
            <a
              href="/contato?assunto=parceria"
              onClick={handlePartnerContact}
              className="btn btn--hero-primary"
            >
              Quero ser parceiro
            </a>
          </div>
        </div>
      </section>

      {/* QUEM NOS APOIA */}
      <section className="partners-logos" aria-labelledby="supporters-title">
        <div className="container">
          <p id="supporters-title" className="partners-logos__label">
            Empresas e escolas que apoiam a UX Brasília
          </p>
          <div className="partners-logos__grid">
            <a
              href="https://www.fiap.com.br/"
              target="_blank"
              rel="noopener noreferrer"
              className="partners-logo-tile"
              aria-label="Visitar site da Alura + FIAP"
            >
              <img
                src="/assets/alura+fiap-cor-horiz.svg"
                alt="Alura + FIAP"
                referrerPolicy="no-referrer"
              />
            </a>
            <a
              href="https://www.thestarter.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="partners-logo-tile"
              aria-label="Visitar site da The Starter"
            >
              <img
                src="/assets/thestarter.svg"
                alt="The Starter"
                referrerPolicy="no-referrer"
              />
            </a>
            <a
              href="https://arara.school/"
              target="_blank"
              rel="noopener noreferrer"
              className="partners-logo-tile"
              aria-label="Visitar site da Arara School"
            >
              <img
                src="/assets/arara-school-logo.png"
                alt="Arara School"
                referrerPolicy="no-referrer"
              />
            </a>
          </div>
        </div>
      </section>

      {/* BENEFÍCIOS EXCLUSIVOS (1 ação por card) */}
      <section className="partners-benefits" aria-labelledby="benefits-title">
        <div className="container">
          <div className="partners-section-head">
            <h2 id="benefits-title" className="section__title partners-section-head__title">
              Benefícios para a comunidade
            </h2>
            <p className="partners-section-head__lead">
              Descontos ativos negociados para quem participa da UX Brasília continuar evoluindo na carreira.
            </p>
          </div>

          <div className="partners-benefits__grid">
            <article className="partner-benefit-card">
              <div className="partner-benefit-card__brand">
                <img
                  src="/assets/alura+fiap-cor-horiz.svg"
                  alt="Alura + FIAP"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="partner-benefit-card__kicker">Cursos online · Tecnologia &amp; UX</span>
              <h3 className="partner-benefit-card__title">15% de desconto na Alura</h3>
              <p className="partner-benefit-card__desc">
                Acesse a maior plataforma de cursos de tecnologia e design do Brasil com condição especial para membros da comunidade.
              </p>
              <div className="partner-benefit-card__footer">
                <a
                  href="https://www.alura.com.br/promocao/comunidade15"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--brand"
                >
                  Acessar desconto Alura
                </a>
              </div>
            </article>

            <article className="partner-benefit-card">
              <div className="partner-benefit-card__brand">
                <img
                  src="/assets/alura+fiap-cor-horiz.svg"
                  alt="FIAP"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="partner-benefit-card__kicker">Graduação, MBA &amp; Pós Tech</span>
              <h3 className="partner-benefit-card__title">Até 20% off na FIAP</h3>
              <p className="partner-benefit-card__desc">
                Garanta <strong>20% de desconto</strong> em MBA, Pós Tech e Graduação Online, ou <strong>10% off</strong> via formulário de parceria.
              </p>
              <div className="partner-benefit-card__footer">
                <a
                  href="https://forms.office.com/pages/responsepage.aspx?id=4r_bEbiJSUW-EM7DZOWVUQxiN5DPP4VImX7i5bKJKoxUNEwyTEVMVTIzMFhFUEJCM0E1R1o3MTZTWS4u&route=shorturl"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--brand"
                >
                  Preencher formulário FIAP
                </a>
              </div>
            </article>

            <article className="partner-benefit-card">
              <div className="partner-benefit-card__brand">
                <img
                  src="/assets/arara-school-logo.png"
                  alt="Arara School"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="partner-benefit-card__kicker">UX Writing &amp; Design Conversacional</span>
              <h3 className="partner-benefit-card__title">Cupom exclusivo na Arara School</h3>
              <p className="partner-benefit-card__desc">
                Escola focada em Design Conversacional, chatbots, voz e IA aplicada à experiência. Use o código abaixo no checkout:
              </p>
              <div className="partner-benefit-card__footer partner-coupon-row">
                <code className="partner-coupon-code">{ARARA_COUPON_CODE}</code>
                <button
                  type="button"
                  onClick={handleCopyCoupon}
                  className="btn btn--brand"
                  aria-live="polite"
                >
                  {copiedCoupon ? 'Cupom copiado!' : 'Copiar cupom'}
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* FORMATOS DE PARCERIA */}
      <section className="partners-formats" aria-labelledby="formats-title">
        <div className="container">
          <div className="partners-section-head">
            <h2 id="formats-title" className="section__title partners-section-head__title">
              Como sua empresa pode apoiar
            </h2>
            <p className="partners-section-head__lead">
              Construímos parcerias flexíveis e sem burocracia, com retorno direto de visibilidade e conexão com talentos de design no DF.
            </p>
          </div>

          <div className="partners-formats__grid">
            {PARTNERSHIP_FORMATS.map((item) => (
              <article key={item.number} className="partner-format-card">
                <span className="partner-format-card__num">{item.number}</span>
                <h3 className="partner-format-card__title">{item.title}</h3>
                <p className="partner-format-card__desc">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SEJA NOSSO PARCEIRO */}
      <section className="partners-cta-band" aria-labelledby="join-partners-title">
        <div className="container partners-cta-band__inner">
          <h2 id="join-partners-title" className="section__title section__title--light">
            Vamos construir a próxima edição juntos?
          </h2>
          <p className="partners-cta-band__lead">
            Associe sua marca a uma comunidade ativa e acolhedora, conectando-se diretamente com profissionais, lideranças e estudantes de tecnologia e design em Brasília.
          </p>

          <dl className="partners-stats" aria-label="Alcance da comunidade UX Brasília">
            {COMMUNITY_METRICS.map((metric) => (
              <div key={metric.label} className="partners-stat">
                <dt className="partners-stat__value">{metric.value}</dt>
                <dd className="partners-stat__label">{metric.label}</dd>
              </div>
            ))}
            <div className="partners-stat">
              <dt className="partners-stat__value">450+</dt>
              <dd className="partners-stat__label">seguidores no Instagram</dd>
            </div>
          </dl>

          <a
            href="/contato?assunto=parceria"
            onClick={handlePartnerContact}
            className="btn btn--hero-primary"
          >
            Falar sobre parceria
          </a>
        </div>
      </section>
    </main>
  );
};
