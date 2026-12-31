import React, { useEffect, useMemo, useState } from 'react';
import { COMMUNITY_LINKS, COMMUNITY_METRICS } from '../data/community';
import { eventsData, EventItem } from '../data/events';
import { blogPostsData, getReadingTimeMinutes } from '../data/posts';
import { teamData } from '../data/team';

interface HomePageProps {
  onNavigate: (path: string) => void;
}

interface EventWithYear extends EventItem {
  year: string;
}

interface HeroPhoto {
  src: string;
  position: string;
}

const HERO_SLIDE_DURATION_MS = 5500;

const HERO_COMMUNITY_PHOTOS: HeroPhoto[] = [
  {
    src: '/assets/aistudio/Palestra_UX-33_6e156f71.jpg',
    position: 'center 42%',
  },
  {
    src: '/assets/aistudio/Palestra_UX-25__1__5d5a2bd8.jpg',
    position: 'center 45%',
  },
  {
    src: '/assets/aistudio/20250815_204238_5a31454d.jpg',
    position: 'center 34%',
  },
  {
    src: '/assets/aistudio/IMG_7757_ab341b61.jpg',
    position: 'center 42%',
  },
  {
    src: '/assets/aistudio/70_12-encontro_e0c16672.JPG',
    position: 'center 42%',
  },
  {
    src: '/assets/aistudio/IMG_7936_b1d285c2.jpg',
    position: 'center 42%',
  },
];

function getStatusLabel(status: EventItem['status']): string {
  if (status === 'realizado') return 'Realizado';
  if (status === 'em andamento') return 'Inscrições abertas';
  return 'Em breve';
}

function getActionLabel(linkType: EventItem['linkType']): string {
  if (linkType === 'video') return 'Ver vídeo';
  if (linkType === 'photos') return 'Ver fotos';
  if (linkType === 'tickets') return 'Ver ingressos';
  return 'Saiba mais';
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const years = useMemo(
    () => Object.keys(eventsData).sort((a, b) => Number(b) - Number(a)),
    []
  );

  const [selectedYear, setSelectedYear] = useState<string>('todos');
  const [showAllEvents, setShowAllEvents] = useState<boolean>(false);
  const [activeSlide, setActiveSlide] = useState<number>(0);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) return;

    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_COMMUNITY_PHOTOS.length);
    }, HERO_SLIDE_DURATION_MS);

    return () => window.clearInterval(timer);
  }, []);

  const allEvents = useMemo<EventWithYear[]>(() => {
    return years.flatMap((year) =>
      eventsData[year].map((event) => ({ ...event, year }))
    );
  }, [years]);

  const upcomingEvent = useMemo<EventWithYear | undefined>(
    () => allEvents.find((event) => event.status !== 'realizado'),
    [allEvents]
  );

  const filteredEvents = useMemo<EventWithYear[]>(() => {
    const base = allEvents.filter((event) => event !== upcomingEvent);
    if (selectedYear === 'todos') {
      return base;
    }
    return base.filter((event) => event.year === selectedYear);
  }, [allEvents, upcomingEvent, selectedYear]);

  const visibleEvents = useMemo(() => {
    if (selectedYear !== 'todos' || showAllEvents) {
      return filteredEvents;
    }
    return filteredEvents.slice(0, 6);
  }, [filteredEvents, selectedYear, showAllEvents]);

  const coordMembers = useMemo(
    () => teamData.filter((m) => m.group === 'coordenacao'),
    []
  );

  const featuredBlogPosts = useMemo(() => blogPostsData.slice(0, 3), []);

  const handleScrollTo = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleInternalNav = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="home-page">
      {/* HERO */}
      <section id="hero" className="hero hero--home hero--carousel">
        <div className="hero-carousel" aria-hidden="true">
          {HERO_COMMUNITY_PHOTOS.map((photo, index) => (
            <img
              key={photo.src}
              src={photo.src}
              alt=""
              loading={index === 0 ? 'eager' : 'lazy'}
              referrerPolicy="no-referrer"
              className={`hero-carousel__slide ${
                index === activeSlide ? 'hero-carousel__slide--active' : ''
              }`}
              style={{ objectPosition: photo.position }}
            />
          ))}
          <div className="hero-carousel__scrim" />
        </div>

        <div className="container hero__content">
          <h1 className="hero__title">
            A comunidade onde o design é <span className="nowrap">coletivo</span> e a experiência{' '}
            <span className="nowrap">é compartilhada!</span>
          </h1>
          <p className="hero__desc">
            Somos a UXBrasília, um espaço aberto e colaborativo para quem estuda, trabalha ou é apaixonado por criar melhores produtos e serviços.
          </p>

          <div className="hero__cta">
            <a
              href={COMMUNITY_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--hero-primary"
            >
              Entrar no WhatsApp
            </a>
            <a
              href="#eventos"
              onClick={(e) => handleScrollTo(e, 'eventos')}
              className="btn btn--hero-secondary"
            >
              Ver eventos
            </a>
          </div>

          <dl className="hero__proof" aria-label="Números da comunidade UX Brasília">
            {COMMUNITY_METRICS.map((metric) => (
              <div key={metric.label} className="hero__proof-item">
                <dt className="hero__proof-value">{metric.value}</dt>
                <dd className="hero__proof-label">{metric.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* EVENTOS */}
      <section id="eventos" className="events events--radar" aria-labelledby="events-title">
        <div className="container">
          <div className="events__header">
            <div>
              <h2 id="events-title" className="section__title events__title">
                Nossos eventos
              </h2>
              <p className="events__lead">
                Encontros presenciais, rodas de conversa e workshops gratuitos feitos pela comunidade de design do DF.
              </p>
            </div>

            <div className="events__tabs" role="tablist" aria-label="Filtrar eventos por ano">
              <button
                type="button"
                role="tab"
                aria-selected={selectedYear === 'todos'}
                className={`events__tab ${selectedYear === 'todos' ? 'events__tab--active' : ''}`}
                onClick={() => {
                  setSelectedYear('todos');
                  setShowAllEvents(false);
                }}
              >
                Todos
              </button>
              {years.map((year) => (
                <button
                  key={year}
                  type="button"
                  role="tab"
                  aria-selected={selectedYear === year}
                  className={`events__tab ${selectedYear === year ? 'events__tab--active' : ''}`}
                  onClick={() => setSelectedYear(year)}
                >
                  {year}
                </button>
              ))}
            </div>
          </div>

          {/* Próximo evento / radar */}
          {upcomingEvent ? (
            <article className="next-event-card next-event-card--live">
              <div className="next-event-card__body">
                <div className="next-event-card__meta">
                  <span>{getStatusLabel(upcomingEvent.status)}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {upcomingEvent.date} de {upcomingEvent.year}
                  </span>
                </div>
                <h3 className="next-event-card__title">{upcomingEvent.title}</h3>
                <p className="next-event-card__desc">
                  {upcomingEvent.local}
                  {upcomingEvent.hora ? ` · ${upcomingEvent.hora}` : ''}
                </p>
              </div>
              <div className="next-event-card__actions">
                {upcomingEvent.linkUrl && (
                  <a
                    href={upcomingEvent.linkUrl}
                    target={upcomingEvent.linkUrl.startsWith('http') ? '_blank' : undefined}
                    rel={upcomingEvent.linkUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="btn btn--primary"
                  >
                    {getActionLabel(upcomingEvent.linkType)}
                  </a>
                )}
              </div>
            </article>
          ) : (
            <div className="next-event-card">
              <div className="next-event-card__body">
                <div className="next-event-card__meta">
                  <span>Próximo encontro</span>
                  <span aria-hidden="true">·</span>
                  <span>Brasília, DF</span>
                </div>
                <h3 className="next-event-card__title">Nova edição presencial em preparação</h3>
                <p className="next-event-card__desc">
                  As vagas gratuitas dos nossos encontros esgotam rápido e são divulgadas primeiro no grupo oficial da comunidade.
                </p>
              </div>
              <div className="next-event-card__actions">
                <a
                  href={COMMUNITY_LINKS.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--brand"
                >
                  Receber aviso no WhatsApp
                </a>
              </div>
            </div>
          )}

          {/* Grid de eventos */}
          <div className="events__grid">
            {visibleEvents.map((event, idx) => {
              const hasLink = Boolean(event.linkType && event.linkUrl);
              const isExternal = Boolean(event.linkUrl?.startsWith('http'));

              return (
                <article
                  key={`${event.year}-${event.title}-${idx}`}
                  className={`event-card event-card--${event.color}`}
                >
                  <div className="event-card__meta-line">
                    <span>{event.date}</span>
                    <span aria-hidden="true">·</span>
                    <span>{event.year}</span>
                    <span aria-hidden="true">·</span>
                    <span>{getStatusLabel(event.status)}</span>
                  </div>
                  <h3 className="event-card__title">{event.title}</h3>
                  <p className="event-card__desc">
                    {event.local}
                    {event.hora ? ` · ${event.hora}` : ''}
                  </p>
                  {hasLink && event.linkUrl ? (
                    <a
                      href={event.linkUrl}
                      target={isExternal ? '_blank' : undefined}
                      rel={isExternal ? 'noopener noreferrer' : undefined}
                      onClick={(e) => {
                        if (!isExternal) {
                          e.preventDefault();
                          onNavigate(event.linkUrl!);
                        }
                      }}
                      className="event-card__action"
                    >
                      <span>{getActionLabel(event.linkType)}</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  ) : (
                    <span className="event-card__footnote">Encontro presencial realizado</span>
                  )}
                </article>
              );
            })}
          </div>

          {selectedYear === 'todos' && filteredEvents.length > 6 && (
            <div className="events__more">
              <button
                type="button"
                className="events__more-btn"
                onClick={() => setShowAllEvents((prev) => !prev)}
              >
                {showAllEvents
                  ? 'Mostrar menos eventos'
                  : `Ver todos os eventos (${filteredEvents.length})`}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* PARTICIPE & APOIE (mantido enxuto conforme solicitado) */}
      <section id="participe" className="participate" aria-labelledby="participate-title">
        <div className="container">
          <h2 id="participate-title" className="section__title participate__title">
            Construa os próximos encontros com a gente
          </h2>

          <div className="participate__grid">
            {/* Palestrantes */}
            <article className="participate-card participate-card--speaker">
              <div className="participate-card__top">
                <div className="participate-card__icon" aria-hidden="true">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3Z" />
                    <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
                    <line x1="12" y1="19" x2="12" y2="22" />
                  </svg>
                </div>
                <span className="participate-card__kicker">Palestrantes</span>
              </div>
              <h3 className="participate-card__title">Palestre ou dê um workshop</h3>
              <p className="participate-card__desc">
                Divida um case real ou aprendizado com a comunidade — primeira vez no palco é bem-vinda.
              </p>
              <div className="participate-card__actions">
                <a
                  href="/contato?assunto=palestra"
                  onClick={(e) => handleInternalNav(e, '/contato?assunto=palestra')}
                  className="btn btn--brand"
                >
                  Propor palestra
                </a>
              </div>
            </article>

            {/* Parceiros */}
            <article className="participate-card participate-card--partner">
              <div className="participate-card__top">
                <div className="participate-card__icon" aria-hidden="true">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
                    <path d="M12 5 9.04 7.96a2.17 2.17 0 0 0 0 3.08c.82.82 2.13.85 3 .07l2.07-1.9a2.82 2.82 0 0 1 3.79 0l2.96 2.66" />
                    <path d="m18 15-2-2" />
                    <path d="m15 18-2-2" />
                  </svg>
                </div>
                <span className="participate-card__kicker">Parceiros</span>
              </div>
              <h3 className="participate-card__title">Apoie a comunidade</h3>
              <p className="participate-card__desc">
                Ceda espaço para encontros, apoie o coffee break ou ofereça benefícios para os membros.
              </p>
              <div className="participate-card__actions">
                <a
                  href="/contato?assunto=parceria"
                  onClick={(e) => handleInternalNav(e, '/contato?assunto=parceria')}
                  className="btn btn--white"
                >
                  Quero ser parceiro
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* DESTAQUES DO BLOG */}
      <section id="blog-destaques" className="home-blog" aria-labelledby="home-blog-title">
        <div className="container">
          <div className="home-blog__header">
            <div>
              <h2 id="home-blog-title" className="section__title home-blog__title">
                Do blog da comunidade
              </h2>
              <p className="home-blog__lead">
                Guias práticos de UX/UI, pesquisa, Figma e carreira escritos por quem vive produto no dia a dia.
              </p>
            </div>
            <a
              href="/blog"
              onClick={(e) => handleInternalNav(e, '/blog')}
              className="home-blog__all-link"
            >
              Ver todos os artigos →
            </a>
          </div>

          <div className="home-blog__grid">
            {featuredBlogPosts.map((post) => (
              <article key={post.id} className="blog-card">
                <div className="blog-card__media">
                  <img
                    src={post.image}
                    alt={post.imageAlt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="blog-card__body">
                  <div className="blog-meta-line">
                    <span className="blog-meta-line__cat">{post.category}</span>
                    <span className="blog-meta-line__sep" aria-hidden="true">·</span>
                    <span>{getReadingTimeMinutes(post)} min de leitura</span>
                  </div>
                  <h3 className="blog-card__title">
                    <a
                      href={`/blog?id=${post.id}`}
                      className="blog-card__stretched-link"
                      onClick={(e) => handleInternalNav(e, `/blog?id=${post.id}`)}
                    >
                      {post.title}
                    </a>
                  </h3>
                  <p className="blog-card__excerpt">{post.excerpt}</p>
                  <span className="blog-card__cta" aria-hidden="true">
                    Ler artigo →
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SOBRE / PROPÓSITO / VALORES */}
      <section id="sobre" className="features">
        <div className="container">
          <h2 className="section__title">
            Apaixonados por design, <br /> movidos por pessoas.
          </h2>

          <div className="features__grid">
            <article className="feature-card">
              <div className="feature-card__head">
                <span className="feature-card__num">01</span>
                <span className="feature-card__arrow" aria-hidden="true">↗</span>
              </div>
              <h3 className="feature-card__title">Sobre nós</h3>
              <p className="feature-card__text">
                O UX Brasília nasceu da vontade de criar um ponto de encontro para a cena de tecnologia e design no Distrito Federal.
                Mais do que um grupo, somos uma comunidade que acredita no poder da colaboração para o crescimento profissional e pessoal de cada um.
              </p>
            </article>

            <article className="feature-card feature-card--highlight">
              <div className="feature-card__head">
                <span className="feature-card__num">02</span>
                <span className="feature-card__arrow" aria-hidden="true">↗</span>
              </div>
              <h3 className="feature-card__title">Nosso propósito</h3>
              <p className="feature-card__text">
                Construir um espaço de conexão e apoio entre designers, promovendo aprendizado, desenvolvimento coletivo e
                impacto social, com base na empatia, pertencimento e objetivos compartilhados.
              </p>
            </article>

            <article className="feature-card">
              <div className="feature-card__head">
                <span className="feature-card__num">03</span>
                <span className="feature-card__arrow" aria-hidden="true">↗</span>
              </div>
              <h3 className="feature-card__title">Valores</h3>
              <p className="feature-card__text">
                <strong>Colaboração acima de tudo:</strong> acreditamos que juntos vamos mais longe.<br />
                <strong>Aprendizado contínuo:</strong> estamos sempre abertos a novas ideias e perspectivas.<br />
                <strong>Inclusão e diversidade:</strong> criamos um espaço seguro e acolhedor para todo mundo.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* TIME / COORDENAÇÃO */}
      <section className="team" aria-labelledby="team-title">
        <div className="team__bg" aria-hidden="true"></div>
        <div className="container">
          <div className="team__header-centered">
            <h2 id="team-title" className="section__title section__title--light">
              Quem faz acontecer
            </h2>
            <p className="team__subtitle">
              Coordenação voluntária que organiza os encontros, parcerias e canais abertos da comunidade em Brasília.
            </p>
          </div>

          <div className="team__grid team__grid--centered">
            {coordMembers.map((member) => (
              <figure className="team-card" key={member.id}>
                <img
                  src={member.img}
                  alt={member.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    if (member.fallbackImg && target.src !== member.fallbackImg) {
                      target.src = member.fallbackImg;
                    } else {
                      target.src = '/assets/perfis/gui.jpg';
                    }
                  }}
                />
                <figcaption>
                  <span className="team-card__kicker">{member.badgeLabel}</span>
                  <h3>{member.name}</h3>
                  <p>{member.role}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* CTA WHATSAPP — FIGMA MULTIPLAYER CANVAS */}
      <section id="cta-whatsapp" className="cta-whatsapp">
        <div className="cta-canvas" aria-hidden="true">
          <div className="cta-canvas__grid"></div>
          <div className="cta-canvas__frame cta-canvas__frame--left">
            <span className="cta-canvas__frame-tag">Frame 01</span>
          </div>
          <div className="cta-canvas__frame cta-canvas__frame--right">
            <span className="cta-canvas__frame-tag">Auto Layout</span>
          </div>

          <div className="figma-cursor figma-cursor--1">
            <svg className="figma-cursor__arrow" width="18" height="20" viewBox="0 0 18 20" fill="none">
              <path
                d="M1.5 1.5L16.2 9.4L9.7 11.3L6.8 17.8L1.5 1.5Z"
                fill="#1A61FF"
                stroke="#FFFFFF"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
            <span className="figma-cursor__label">UX Research</span>
          </div>

          <div className="figma-cursor figma-cursor--2">
            <svg className="figma-cursor__arrow" width="18" height="20" viewBox="0 0 18 20" fill="none">
              <path
                d="M1.5 1.5L16.2 9.4L9.7 11.3L6.8 17.8L1.5 1.5Z"
                fill="#F5C400"
                stroke="#FFFFFF"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
            <span className="figma-cursor__label">UI Design</span>
          </div>

          <div className="figma-cursor figma-cursor--3">
            <svg className="figma-cursor__arrow" width="18" height="20" viewBox="0 0 18 20" fill="none">
              <path
                d="M1.5 1.5L16.2 9.4L9.7 11.3L6.8 17.8L1.5 1.5Z"
                fill="#FF5C8D"
                stroke="#FFFFFF"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
            <span className="figma-cursor__label">Product</span>
          </div>

          <div className="figma-cursor figma-cursor--4">
            <svg className="figma-cursor__arrow" width="18" height="20" viewBox="0 0 18 20" fill="none">
              <path
                d="M1.5 1.5L16.2 9.4L9.7 11.3L6.8 17.8L1.5 1.5Z"
                fill="#0F241A"
                stroke="#FFFFFF"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>
            <span className="figma-cursor__label">Front-end</span>
          </div>
        </div>

        <div className="container cta-whatsapp__content">
          <h2 className="cta-whatsapp__title">
            Não fique desenhando sozinh@{' '}
            <span className="cta-selection-box nowrap">
              no quadradinho.
              <span className="cta-selection-box__handle cta-selection-box__handle--tl" aria-hidden="true"></span>
              <span className="cta-selection-box__handle cta-selection-box__handle--tr" aria-hidden="true"></span>
              <span className="cta-selection-box__handle cta-selection-box__handle--bl" aria-hidden="true"></span>
              <span className="cta-selection-box__handle cta-selection-box__handle--br" aria-hidden="true"></span>
            </span>
          </h2>
          <p className="cta-whatsapp__desc">
            Participe do nosso grupo oficial no WhatsApp. É lá onde as vagas reais aparecem, o bate-papo é livre e o networking acontece diariamente com profissionais do DF.
          </p>
          <div className="cta-whatsapp__cta">
            <a
              href={COMMUNITY_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary"
            >
              Entrar no grupo do WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
