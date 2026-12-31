import React, { useEffect, useRef, useState } from 'react';
import { COMMUNITY_LINKS } from '../data/community';

export type ContactSubject = 'comunidade' | 'palestra' | 'parceria';

interface ContatoPageProps {
  onNavigate: (path: string) => void;
  initialSubject?: string | null;
}

function normalizeSubject(raw?: string | null): ContactSubject {
  if (!raw) return 'comunidade';
  const normalized = raw.toLowerCase().trim();
  if (normalized === 'palestra' || normalized === 'palestrante' || normalized === 'workshop') {
    return 'palestra';
  }
  if (normalized === 'parceria' || normalized === 'parceiro' || normalized === 'patrocinio') {
    return 'parceria';
  }
  return 'comunidade';
}

const SUBJECT_CONFIG: Record<
  ContactSubject,
  {
    tabLabel: string;
    formTitle: string;
    helperTitle: string;
    helperText: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitLabel: string;
  }
> = {
  comunidade: {
    tabLabel: 'Falar com a comunidade',
    formTitle: 'Envie sua mensagem para a coordenação',
    helperTitle: 'Dúvidas, sugestões ou feedbacks',
    helperText:
      'Para conversas diárias, vagas e networking, o grupo do WhatsApp logo abaixo costuma ser ainda mais rápido. Para assuntos diretos com a coordenação, escreva aqui.',
    messageLabel: 'Mensagem',
    messagePlaceholder: 'Conte como podemos ajudar...',
    submitLabel: 'Enviar mensagem',
  },
  palestra: {
    tabLabel: 'Quero palestrar / workshop',
    formTitle: 'Proponha sua palestra ou workshop',
    helperTitle: 'Formatos aceitos: Talk 20 min · Painel · Workshop prático',
    helperText:
      'Não precisa ter experiência prévia em palco. Compartilhe uma ideia de tema ou case real e a equipe entra em contato para alinharmos data e formato.',
    messageLabel: 'Resumo da ideia ou experiência que quer compartilhar',
    messagePlaceholder:
      'Conte brevemente sobre o tema, o que o público vai aprender e se prefere presencial ou online...',
    submitLabel: 'Enviar proposta de palestra',
  },
  parceria: {
    tabLabel: 'Quero ser parceiro',
    formTitle: 'Vamos construir uma parceria juntos',
    helperTitle: 'Formas de apoio: Sede de evento · Coffee & brindes · Benefícios · Patrocínio',
    helperText:
      'Conecte sua empresa, escola ou produto aos designers do Distrito Federal. Conte como imagina apoiar a comunidade e retornamos com as próximas datas disponíveis.',
    messageLabel: 'Detalhes sobre a parceria ou proposta',
    messagePlaceholder:
      'Conte um pouco sobre a sua organização e como gostaria de apoiar o UX Brasília...',
    submitLabel: 'Enviar proposta de parceria',
  },
};

export const ContatoPage: React.FC<ContatoPageProps> = ({ initialSubject }) => {
  const [subject, setSubject] = useState<ContactSubject>(() => normalizeSubject(initialSubject));
  const [formData, setFormData] = useState({
    nome: '',
    email: '',
    formatoPalestra: 'Talk (20 min)',
    temaPalestra: '',
    perfilLink: '',
    empresa: '',
    tipoApoio: 'Ceder espaço para evento',
    mensagem: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const formSectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const resolved = normalizeSubject(initialSubject);
    setSubject(resolved);

    if (initialSubject) {
      window.setTimeout(() => {
        formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
    }
  }, [initialSubject]);

  const currentConfig = SUBJECT_CONFIG[subject];

  const handleSubjectChange = (nextSubject: ContactSubject) => {
    setSubject(nextSubject);
    setIsSent(false);
    setErrorMsg(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!formData.nome.trim()) {
      setErrorMsg('Por favor, informe seu nome.');
      return;
    }

    const emailTrimmed = formData.email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailTrimmed)) {
      setErrorMsg('Informe um endereço de e-mail válido para podermos responder.');
      return;
    }

    if (subject === 'palestra' && !formData.temaPalestra.trim()) {
      setErrorMsg('Informe um tema ou título provisório para a sua palestra ou workshop.');
      return;
    }

    if (subject === 'parceria' && !formData.empresa.trim()) {
      setErrorMsg('Informe o nome da empresa ou instituição interessada na parceria.');
      return;
    }

    if (!formData.mensagem.trim()) {
      setErrorMsg('Escreva uma breve mensagem antes de enviar.');
      return;
    }

    setIsSubmitting(true);

    const submissionData = new FormData();
    submissionData.append('assunto', currentConfig.tabLabel);
    submissionData.append('nome', formData.nome.trim());
    submissionData.append('email', emailTrimmed);

    if (subject === 'palestra') {
      submissionData.append('formato_palestra', formData.formatoPalestra);
      submissionData.append('tema_palestra', formData.temaPalestra.trim());
      if (formData.perfilLink.trim()) {
        submissionData.append('linkedin_portfolio', formData.perfilLink.trim());
      }
    } else if (subject === 'parceria') {
      submissionData.append('empresa_organizacao', formData.empresa.trim());
      submissionData.append('tipo_apoio', formData.tipoApoio);
    }

    submissionData.append('mensagem', formData.mensagem.trim());

    try {
      const response = await fetch('https://formspree.io/f/mldweppa', {
        method: 'POST',
        body: submissionData,
        headers: { Accept: 'application/json' },
      });

      if (!response.ok) {
        throw new Error('Falha no envio');
      }

      setIsSent(true);
      setFormData({
        nome: '',
        email: '',
        formatoPalestra: 'Talk (20 min)',
        temaPalestra: '',
        perfilLink: '',
        empresa: '',
        tipoApoio: 'Ceder espaço para evento',
        mensagem: '',
      });
    } catch (err) {
      console.error(err);
      setErrorMsg('Não foi possível enviar sua mensagem agora. Tente novamente em instantes ou fale conosco pelo WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="contato-page">
      <section id="hero-contato" className="hero blog-hero">
        <div className="hero__bg" aria-hidden="true">
          <div className="rings rings--1"></div>
          <div className="rings rings--2"></div>
          <div className="rings rings--3"></div>
          <div className="rings rings--4"></div>
          <div className="rings rings--5"></div>
        </div>

        <div className="container blog-hero__content">
          <h1 className="hero__title">Contato</h1>
          <p className="hero__desc">
            Entre nos nossos canais da comunidade, proponha uma palestra ou converse com a coordenação sobre parcerias e eventos em Brasília.
          </p>
        </div>
      </section>

      {/* Seção 1: Formulário — Fale direto com a coordenação */}
      <section id="formulario-contato" ref={formSectionRef} className="contact-form-section">
        <div className="container">
          <div className="contact-hub">
            <div className="contact-hub__header">
              <h2 className="section__title contact-hub__title">
                Fale direto com a coordenação
              </h2>
              <p className="contact-hub__subtitle">
                Selecione o assunto abaixo para que a sua mensagem chegue já direcionada com as informações certas.
              </p>
            </div>

            <div className="contact-tabs" role="tablist" aria-label="Selecione o assunto do contato">
              {(['comunidade', 'palestra', 'parceria'] as ContactSubject[]).map((key) => {
                const isSelected = subject === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    className={`contact-tab ${isSelected ? 'contact-tab--active' : ''}`}
                    onClick={() => handleSubjectChange(key)}
                  >
                    {SUBJECT_CONFIG[key].tabLabel}
                  </button>
                );
              })}
            </div>

            <div className="contact-card">
              <div className="contact-card__context">
                <p className="contact-card__context-title">{currentConfig.helperTitle}</p>
                <p className="contact-card__context-desc">{currentConfig.helperText}</p>
              </div>

              {isSent ? (
                <div className="contact-success" role="status" aria-live="polite">
                  <h3>Mensagem enviada com sucesso!</h3>
                  <p>
                    Obrigado por falar com o UX Brasília. Nossa coordenação vai ler com carinho e retornar por e-mail em breve.
                  </p>
                  <button
                    type="button"
                    className="contact-success__reset"
                    onClick={() => setIsSent(false)}
                  >
                    Enviar outra mensagem
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="contact-form" noValidate>
                  <h3 className="contact-form__heading">{currentConfig.formTitle}</h3>

                  {errorMsg && (
                    <div className="contact-form__error" role="alert">
                      {errorMsg}
                    </div>
                  )}

                  <div className="contact-form__row">
                    <div className="contact-field">
                      <label htmlFor="nome">Nome</label>
                      <input
                        type="text"
                        id="nome"
                        name="nome"
                        required
                        placeholder="Seu nome completo"
                        value={formData.nome}
                        onChange={(e) => setFormData({ ...formData, nome: e.target.value })}
                      />
                    </div>

                    <div className="contact-field">
                      <label htmlFor="email">E-mail</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        placeholder="voce@exemplo.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      />
                    </div>
                  </div>

                  {subject === 'palestra' && (
                    <>
                      <div className="contact-form__row">
                        <div className="contact-field">
                          <label htmlFor="formatoPalestra">Formato desejado</label>
                          <select
                            id="formatoPalestra"
                            name="formato_palestra"
                            value={formData.formatoPalestra}
                            onChange={(e) =>
                              setFormData({ ...formData, formatoPalestra: e.target.value })
                            }
                          >
                            <option value="Talk (20 min)">Talk (20 min)</option>
                            <option value="Workshop prático">Workshop prático</option>
                            <option value="Painel / Roda de conversa">Painel / Roda de conversa</option>
                            <option value="Ainda estou definindo">Ainda estou definindo</option>
                          </select>
                        </div>

                        <div className="contact-field">
                          <label htmlFor="perfilLink">LinkedIn ou portfólio (opcional)</label>
                          <input
                            type="url"
                            id="perfilLink"
                            name="linkedin_portfolio"
                            placeholder="https://linkedin.com/in/..."
                            value={formData.perfilLink}
                            onChange={(e) =>
                              setFormData({ ...formData, perfilLink: e.target.value })
                            }
                          />
                        </div>
                      </div>

                      <div className="contact-field">
                        <label htmlFor="temaPalestra">Tema ou título provisório</label>
                        <input
                          type="text"
                          id="temaPalestra"
                          name="tema_palestra"
                          required
                          placeholder="Ex.: Como conduzimos testes de usabilidade com baixo orçamento"
                          value={formData.temaPalestra}
                          onChange={(e) =>
                            setFormData({ ...formData, temaPalestra: e.target.value })
                          }
                        />
                      </div>
                    </>
                  )}

                  {subject === 'parceria' && (
                    <div className="contact-form__row">
                      <div className="contact-field">
                        <label htmlFor="empresa">Empresa ou instituição</label>
                        <input
                          type="text"
                          id="empresa"
                          name="empresa_organizacao"
                          required
                          placeholder="Nome da organização"
                          value={formData.empresa}
                          onChange={(e) => setFormData({ ...formData, empresa: e.target.value })}
                        />
                      </div>

                      <div className="contact-field">
                        <label htmlFor="tipoApoio">Como deseja apoiar?</label>
                        <select
                          id="tipoApoio"
                          name="tipo_apoio"
                          value={formData.tipoApoio}
                          onChange={(e) => setFormData({ ...formData, tipoApoio: e.target.value })}
                        >
                          <option value="Ceder espaço para evento">Ceder espaço para evento</option>
                          <option value="Coffee break / brindes">Coffee break / brindes</option>
                          <option value="Cupons ou bolsas de estudo">Cupons ou bolsas de estudo</option>
                          <option value="Patrocínio de edição">Patrocínio de edição</option>
                          <option value="Outro formato">Outro formato</option>
                        </select>
                      </div>
                    </div>
                  )}

                  <div className="contact-field">
                    <label htmlFor="mensagem">{currentConfig.messageLabel}</label>
                    <textarea
                      id="mensagem"
                      name="mensagem"
                      rows={5}
                      required
                      placeholder={currentConfig.messagePlaceholder}
                      value={formData.mensagem}
                      onChange={(e) => setFormData({ ...formData, mensagem: e.target.value })}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn btn--brand contact-form__submit"
                  >
                    {isSubmitting ? 'Enviando...' : currentConfig.submitLabel}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Seção 2: Conecte-se conosco */}
      <section id="contato-redes" className="connect-section">
        <div className="container">
          <div className="connect-header">
            <h2 className="section__title">Conecte-se conosco</h2>
            <p className="connect-header__desc">
              Escolha o canal que faz mais sentido para o seu momento — do bate-papo diário no grupo às palestras gravadas da comunidade.
            </p>
          </div>

          <div className="connect-bento">
            {/* WhatsApp — Canal principal em destaque (largura total no topo) */}
            <a
              href={COMMUNITY_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="connect-card connect-card--whatsapp"
            >
              <div className="connect-card__rings" aria-hidden="true"></div>
              <div className="connect-card__top">
                <div className="connect-card__icon" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 11.5a8.38 8.38 0 0 1-1.23 4.19L20 20l-4.4-1.14A8.5 8.5 0 1 1 21 11.5z"></path>
                    <path d="M16.5 14.5c-.23-.12-1.38-.68-1.59-.76-.21-.08-.36-.12-.51.12-.15.23-.58.76-.71.91-.13.15-.26.17-.49.06-.23-.12-.96-.35-1.83-1.12-.68-.61-1.14-1.37-1.27-1.6-.13-.23-.02-.35.1-.47.1-.1.23-.26.35-.39.12-.13.16-.23.24-.39.08-.15.04-.29-.02-.41-.06-.12-.51-1.24-.7-1.7-.18-.44-.37-.38-.51-.38h-.43c-.15 0-.39.06-.6.29-.2.23-.77.75-.77 1.83s.79 2.11.9 2.26c.11.15 1.55 2.36 3.77 3.3 2.22.94 2.22.63 2.62.59.4-.04 1.3-.53 1.48-1.04.18-.51.18-.94.13-1.04-.05-.1-.2-.15-.43-.27z"></path>
                  </svg>
                </div>
                <span className="connect-card__arrow" aria-hidden="true">↗</span>
              </div>
              <div className="connect-card__body">
                <div className="connect-card__meta">
                  <span>Comunidade ao vivo</span>
                  <span aria-hidden="true">·</span>
                  <span>Canal principal</span>
                </div>
                <h3 className="connect-card__title">Grupo no WhatsApp</h3>
                <p className="connect-card__desc">
                  Vagas reais no DF, trocas diárias de portfólio, dúvidas rápidas e avisos em primeira mão sobre os próximos encontros presenciais.
                </p>
              </div>
              <div className="connect-card__footer">
                <span>Entrar no grupo</span>
              </div>
            </a>

            {/* Instagram */}
            <a
              href={COMMUNITY_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="connect-card connect-card--instagram"
            >
              <div className="connect-card__top">
                <div className="connect-card__icon" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                  </svg>
                </div>
                <span className="connect-card__arrow" aria-hidden="true">↗</span>
              </div>
              <div className="connect-card__body">
                <div className="connect-card__meta">
                  <span>@uxbrasilia</span>
                </div>
                <h3 className="connect-card__title">Instagram</h3>
                <p className="connect-card__desc">
                  Bastidores dos encontros, agenda presencial e conteúdos rápidos toda semana.
                </p>
              </div>
              <div className="connect-card__footer">
                <span>Seguir perfil</span>
              </div>
            </a>

            {/* LinkedIn */}
            <a
              href={COMMUNITY_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="connect-card connect-card--linkedin"
            >
              <div className="connect-card__top">
                <div className="connect-card__icon" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                </div>
                <span className="connect-card__arrow" aria-hidden="true">↗</span>
              </div>
              <div className="connect-card__body">
                <div className="connect-card__meta">
                  <span>UXBrasília</span>
                </div>
                <h3 className="connect-card__title">LinkedIn</h3>
                <p className="connect-card__desc">
                  Artigos, parcerias institucionais, novidades de carreira e cobertura dos eventos.
                </p>
              </div>
              <div className="connect-card__footer">
                <span>Conectar</span>
              </div>
            </a>

            {/* YouTube */}
            <a
              href={COMMUNITY_LINKS.youtube}
              target="_blank"
              rel="noopener noreferrer"
              className="connect-card connect-card--youtube"
            >
              <div className="connect-card__top">
                <div className="connect-card__icon" aria-hidden="true">
                  <svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                  </svg>
                </div>
                <span className="connect-card__arrow" aria-hidden="true">↗</span>
              </div>
              <div className="connect-card__body">
                <div className="connect-card__meta">
                  <span>@UXBrasilia</span>
                </div>
                <h3 className="connect-card__title">YouTube</h3>
                <p className="connect-card__desc">
                  Palestras completas, workshops gravados e rodas de conversa da comunidade.
                </p>
              </div>
              <div className="connect-card__footer">
                <span>Assistir canal</span>
              </div>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};
