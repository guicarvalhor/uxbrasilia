import React from 'react';

interface ObrigadoPageProps {
  onNavigate: (path: string) => void;
}

export const ObrigadoPage: React.FC<ObrigadoPageProps> = ({ onNavigate }) => {
  return (
    <main className="thanks-page">
      <div className="container thanks-layout">
        <div className="thanks-media">
          <img
            src="/assets/Ok-rafiki.png"
            alt="Ilustração de confirmação de envio"
            referrerPolicy="no-referrer"
          />
        </div>

        <section className="thanks-card" aria-labelledby="thanks-title">
          <span className="thanks-card__kicker">Confirmação · UX Brasília</span>
          <h1 id="thanks-title" className="thanks-card__title">
            Mensagem recebida!
          </h1>
          <p className="thanks-card__desc">
            Obrigado por falar com a UX Brasília. Nossa coordenação recebeu seus dados e retornará em breve pelo canal informado.
          </p>
          <div className="thanks-card__actions">
            <button
              type="button"
              className="btn btn--brand"
              onClick={() => onNavigate('/')}
            >
              Voltar para a página inicial
            </button>
          </div>
        </section>
      </div>
    </main>
  );
};
