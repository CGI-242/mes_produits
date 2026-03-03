import React, { useState, useEffect } from 'react';

function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const [performance, setPerformance] = useState(false);

  useEffect(() => {
    const consent = localStorage.getItem('cookie_consent');
    if (!consent) {
      setVisible(true);
    }
  }, []);

  const accepter = () => {
    localStorage.setItem('cookie_consent', 'all');
    setVisible(false);
  };

  const utiliserParametres = () => {
    localStorage.setItem('cookie_consent', JSON.stringify({ performance }));
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.4)', zIndex: 9999,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
    }}>
      <div style={{
        background: 'white', borderRadius: '12px', maxWidth: '600px', width: '90%',
        maxHeight: '80vh', overflow: 'auto', padding: '32px',
      }}>
        <h2 style={{ fontSize: '22px', margin: '0 0 16px 0' }}>Gérer les paramètres</h2>
        <p style={{ fontSize: '14px', color: '#555', lineHeight: '1.6' }}>
          Vous pouvez utiliser cette fenêtre pour gérer vos paramètres de cookies par groupe.
        </p>
        <p style={{ fontSize: '13px', color: '#666', lineHeight: '1.6', marginBottom: '8px' }}>
          Lorsque nous parlons de cookies, nous faisons également références aux technologies similaires. Les cookies sont de petits fichiers texte qui sont transférés depuis nos sites Web ou nos produits et stockés sur votre appareil.
        </p>
        <p style={{ fontSize: '13px', color: '#666', lineHeight: '1.6' }}>
          Nous utilisons des cookies pour améliorer et personnaliser notre service et pour que nos sites Web et nos produits fonctionnent mieux pour vous. Certains cookies sont définis par nous (cookies internes) tandis que d'autres sont définis par des tiers (cookies de tiers). Voici les détails les différents types de cookies que nous utilisons.
        </p>

        <h3 style={{ fontSize: '18px', margin: '24px 0 8px 0', borderTop: '1px solid #e0e0e0', paddingTop: '16px' }}>
          Cookies strictement nécessaires
        </h3>
        <p style={{ fontSize: '13px', color: '#666', lineHeight: '1.6' }}>
          Ces cookies permettent le bon fonctionnement de nos produits et sites web. Ils nous permettent de fournir des fonctions de base telles que la navigation des pages et de contrôler l'accès aux zones sécurisées.
        </p>
        <p style={{ fontSize: '13px', color: '#666', lineHeight: '1.6' }}>
          Comme nos sites Web et nos produits ne peuvent pas fonctionner correctement sans ces cookies, ils ne peuvent pas être désactivés.
        </p>

        <h3 style={{ fontSize: '18px', margin: '24px 0 8px 0', borderTop: '1px solid #e0e0e0', paddingTop: '16px' }}>
          Autres cookies
        </h3>
        <p style={{ fontSize: '13px', color: '#666', lineHeight: '1.6' }}>
          Ces cookies nous aident à améliorer la façon dont nos sites Web et nos produits fonctionnent pour vous, et nous recommandons leur utilisation. Vous pouvez les activer et les désactiver à tout moment. Si vous les désactivez, votre expérience avec nos produits sera affectée et nous serons moins en mesure d'apporter des améliorations. Nous utilisons les types de cookies suivants :
        </p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 0', borderBottom: '1px solid #e0e0e0' }}>
          <span style={{ fontWeight: '600', fontSize: '14px' }}>Performance</span>
          <button
            onClick={() => setPerformance(!performance)}
            style={{
              background: performance ? '#00815d' : '#ccc',
              border: 'none', borderRadius: '20px', width: '52px', height: '28px',
              cursor: 'pointer', position: 'relative', transition: 'background 0.2s',
            }}
          >
            <span style={{
              position: 'absolute', top: '3px',
              left: performance ? '26px' : '3px',
              width: '22px', height: '22px', borderRadius: '50%', background: 'white',
              transition: 'left 0.2s',
            }}></span>
          </button>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '24px', flexWrap: 'wrap' }}>
          <a href="#politique" style={{ color: '#00815d', fontSize: '14px', textDecoration: 'underline', marginRight: 'auto' }}>
            En savoir plus sur notre politique de cookies
          </a>
          <button
            onClick={utiliserParametres}
            style={{
              padding: '10px 20px', border: '2px solid #00815d', background: 'white',
              color: '#00815d', borderRadius: '6px', fontSize: '14px', fontWeight: '600', cursor: 'pointer',
            }}
          >
            Utiliser ces paramètres
          </button>
          <button
            onClick={accepter}
            style={{
              padding: '10px 20px', border: 'none', background: '#00815d',
              color: 'white', borderRadius: '6px', fontSize: '14px', fontWeight: '600', cursor: 'pointer',
            }}
          >
            Accepter tous les cookies
          </button>
        </div>
      </div>
    </div>
  );
}

export default CookieConsent;
