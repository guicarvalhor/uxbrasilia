import React from 'react';
import { COMMUNITY_LINKS } from '../data/community';

interface DecolaPageProps {
  onNavigate: (path: string) => void;
}

const DECOLA_STEPS = [
  {
    number: '01',
    title: 'Inscrição',
    description:
      'Acompanhe a abertura de novas turmas pelo grupo da comunidade e faça sua inscrição gratuita.',
  },
  {
    number: '02',
    title: 'Encontro de abertura',
    description:
      'Participe da live inicial de alinhamento e receba acesso direto às agendas das pessoas mentoras.',
  },
  {
    number: '03',
    title: 'Sessões 1:1',
    description:
      'Agende de 3 a 4 encontros individuais (a cada 15 a 20 dias) focados em portfólio, transição ou carreira.',
  },
  {
    number: '04',
    title: 'Evolução contínua',
    description:
      'Receba feedbacks práticos e direcionamento estruturado para destravar seus próximos passos em UX/UI.',
  },
];

const DECOLA_MENTORS = [
  { name: 'Guilherme Rodrigues', role: 'Coordenação UX Brasília', img: '/decola/assets/gui.png' },
  { name: 'Lucas Paixão', role: 'Product Design', img: '/decola/assets/lucas.png' },
  { name: 'Raianna Soares', role: 'UX/UI Designer', img: '/decola/assets/rai.png' },
  { name: 'Vanessa Lima', role: 'UX Research', img: '/decola/assets/van.png' },
  { name: 'Renato Silva', role: 'Design Ops', img: '/decola/assets/renato.png' },
  { name: 'Marcela Duarte', role: 'UX Writer', img: '/decola/assets/marcela.png' },
  { name: 'Thiago Martins', role: 'Product Strategy', img: '/decola/assets/thiago.png' },
  { name: 'Laila Costa', role: 'Design System', img: '/decola/assets/lai.png' },
  { name: 'Carlos Eduardo', role: 'Service Design', img: '/decola/assets/carlos.png' },
];

export const DecolaPage: React.FC<DecolaPageProps> = () => {
  return (
    <main className="decola-page">
      {/* HERO */}
      <section id="hero-decola" className="hero hero--subpage">
        <div className="hero__bg" aria-hidden="true">
          <div className="rings rings--1"></div>
          <div className="rings rings--2"></div>
          <div className="rings rings--3"></div>
          <div className="rings rings--4"></div>
          <div className="rings rings--5"></div>
        </div>

        <div className="container hero__content">
          <h1 className="hero__title">Decola UX Brasília</h1>
          <p className="hero__desc">
            Programa de mentoria <strong>100% gratuito</strong> com duração de 2 meses, conectando pessoas da comunidade a profissionais experientes de UX/UI no DF.
          </p>
          <div className="hero__cta">
            <a
              href={COMMUNITY_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--hero-primary"
            >
              Receber aviso da próxima turma
            </a>
          </div>
        </div>
      </section>

      {/* COMO FUNCIONA */}
      <section className="decola-section" aria-labelledby="decola-about-title">
        <div className="container">
          <div className="partners-section-head">
            <h2 id="decola-about-title" className="section__title partners-section-head__title">
              Como funciona a mentoria
            </h2>
            <p className="partners-section-head__lead">
              Durante 2 meses, participantes têm acesso às agendas das pessoas mentoras para realizar encontros individuais com flexibilidade de tema e ritmo.
            </p>
          </div>

          <div className="decola-steps__grid">
            {DECOLA_STEPS.map((step) => (
              <article key={step.number} className="decola-step-card">
                <span className="decola-step-card__num">{step.number}</span>
                <h3 className="decola-step-card__title">{step.title}</h3>
                <p className="decola-step-card__desc">{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* MENTORES */}
      <section className="decola-mentors" aria-labelledby="decola-mentors-title">
        <div className="container">
          <div className="partners-section-head">
            <h2 id="decola-mentors-title" className="section__title partners-section-head__title">
              Pessoas mentoras do programa
            </h2>
            <p className="partners-section-head__lead">
              Profissionais voluntários da comunidade que compartilham repertório de produto, pesquisa, escrita, estratégia e design systems.
            </p>
          </div>

          <div className="decola-mentors__grid">
            {DECOLA_MENTORS.map((mentor) => (
              <figure key={mentor.name} className="decola-mentor-card">
                <img
                  src={mentor.img}
                  alt={mentor.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/perfis/gui.jpg';
                  }}
                />
                <figcaption>
                  <h3 className="decola-mentor-card__name">{mentor.name}</h3>
                  <p className="decola-mentor-card__role">{mentor.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA PRÓXIMA TURMA */}
      <section className="partners-cta-band" aria-labelledby="decola-cta-title">
        <div className="container partners-cta-band__inner">
          <h2 id="decola-cta-title" className="section__title section__title--light">
            Quer participar da próxima edição?
          </h2>
          <p className="partners-cta-band__lead">
            As inscrições gratuitas do Decola UX Brasília são divulgadas em primeira mão no grupo oficial da comunidade no WhatsApp.
          </p>
          <a
            href={COMMUNITY_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--hero-primary"
          >
            Entrar no grupo do WhatsApp
          </a>
        </div>
      </section>
    </main>
  );
};
