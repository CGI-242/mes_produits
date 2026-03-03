import React from 'react';
import { CABINET_INFO, PREVIEW_DATA, DOCUMENT_TYPES } from '../comptaData';

function DocumentPreview({ companyName, preferences, documentType = 'facture' }) {
  const {
    logoPosition = 'gauche',
    logoSize = 'moyen',
    addressPosition = 'droite',
    fontFamily = 'Segoe UI',
    fontSize = '10',
    colorPrimary = '#00815d',
    colorSecondary = '#333333',
    headerPosition = 'standard',
    showNumero = true,
    showDate = true,
    showEcheance = true,
    showReference = false,
    showConditions = true,
    mentionsCorps = '',
    piedDePage1 = '',
    piedDePage2 = '',
  } = preferences || {};

  const today = new Date().toLocaleDateString('fr-FR');
  const docTypeInfo = DOCUMENT_TYPES.find(d => d.id === documentType) || DOCUMENT_TYPES[0];
  const data = PREVIEW_DATA[documentType] || PREVIEW_DATA.facture;
  const cabinet = CABINET_INFO;
  const nom = companyName || cabinet.nom;
  const isBonLivraison = documentType === 'bon-livraison';
  const isDevis = documentType === 'devis';
  const isAvoir = documentType === 'avoir';

  const headerCompact = headerPosition === 'compact';
  const headerEtendu = headerPosition === 'etendu';

  return (
    <div className="compta-doc-preview">
      <div
        className="compta-doc-page"
        style={{
          fontFamily,
          fontSize: `${fontSize}px`,
          color: colorSecondary,
        }}
      >
        {/* En-tete */}
        <div
          className="compta-doc-header"
          style={{
            flexDirection: headerCompact ? 'column' : 'row',
            gap: headerCompact ? '10px' : headerEtendu ? '40px' : '16px',
          }}
        >
          <div className={`compta-doc-logo-area compta-doc-logo-${logoPosition}`}>
            <div
              className={`compta-doc-logo-placeholder compta-doc-logo-size-${logoSize}`}
              style={{ borderColor: colorPrimary, color: colorPrimary }}
            >
              LOGO
            </div>
            <div className="compta-doc-company">
              <strong style={{ color: colorPrimary }}>{nom}</strong>
              <span>{cabinet.adresse}</span>
              <span>{cabinet.codePostal} {cabinet.ville}</span>
              <span>SIRET : {cabinet.siret}</span>
              <span>TVA : {cabinet.tvaIntra}</span>
            </div>
          </div>
          <div
            className="compta-doc-dest"
            style={{ textAlign: addressPosition === 'gauche' ? 'left' : 'right' }}
          >
            <strong>{data.client.nom}</strong>
            <span>{data.client.adresse}</span>
            <span>{data.client.ville}</span>
          </div>
        </div>

        {/* Titre document */}
        <div className="compta-doc-title" style={{ color: colorPrimary }}>
          {docTypeInfo.titre}
        </div>

        {/* Infos document */}
        <div className="compta-doc-infos" style={{ color: colorSecondary }}>
          {showNumero && <span>N° : {data.numero}</span>}
          {showDate && <span>Date : {today}</span>}
          {showEcheance && !isBonLivraison && (
            <span>{isDevis ? 'Validité' : 'Échéance'} : {isDevis ? (data.validite || '30 jours') : '30 jours'}</span>
          )}
          {showReference && isAvoir && data.referenceOrigine && (
            <span>Réf. facture : {data.referenceOrigine}</span>
          )}
          {showReference && !isAvoir && <span>Réf. : CMD-001</span>}
          {showConditions && !isBonLivraison && <span>Conditions : 30 jours</span>}
        </div>

        {/* Table articles */}
        <table className="compta-doc-table">
          <thead>
            <tr style={{ backgroundColor: colorPrimary, color: '#fff' }}>
              <th>Désignation</th>
              <th>Qté</th>
              {!isBonLivraison && <th>PU HT</th>}
              {!isBonLivraison && <th>Total HT</th>}
            </tr>
          </thead>
          <tbody>
            {data.lignes.map((ligne, i) => (
              <tr key={i}>
                <td>{ligne.designation}</td>
                <td>{ligne.qte}</td>
                {!isBonLivraison && <td style={{ textAlign: 'right' }}>{ligne.pu} €</td>}
                {!isBonLivraison && <td style={{ textAlign: 'right' }}>{ligne.total} €</td>}
              </tr>
            ))}
          </tbody>
        </table>

        {/* Totaux */}
        {!isBonLivraison && data.totalHT && (
          <div className="compta-doc-totals">
            <div className="compta-doc-total-row">
              <span>Total HT</span>
              <strong>{data.totalHT} €</strong>
            </div>
            <div className="compta-doc-total-row">
              <span>TVA {data.tauxTVA}</span>
              <strong>{data.totalTVA} €</strong>
            </div>
            <div
              className="compta-doc-total-row compta-doc-total-ttc"
              style={{ color: colorPrimary, borderTopColor: colorPrimary }}
            >
              <span>Total TTC</span>
              <strong>{data.totalTTC} €</strong>
            </div>
          </div>
        )}

        {/* Signature / bon de livraison */}
        {isBonLivraison && (
          <div className="compta-doc-signature">
            <div className="compta-doc-signature-block">
              <span style={{ color: colorSecondary }}>Signature expéditeur</span>
              <div className="compta-doc-signature-line" style={{ borderColor: colorPrimary }}></div>
            </div>
            <div className="compta-doc-signature-block">
              <span style={{ color: colorSecondary }}>Signature destinataire</span>
              <div className="compta-doc-signature-line" style={{ borderColor: colorPrimary }}></div>
            </div>
          </div>
        )}

        {/* Mention devis */}
        {isDevis && (
          <div className="compta-doc-devis-mention" style={{ color: colorSecondary }}>
            <em>Bon pour accord — Date et signature du client :</em>
            <div className="compta-doc-signature-line" style={{ borderColor: colorPrimary, marginTop: '8px' }}></div>
          </div>
        )}

        {/* Mentions */}
        {mentionsCorps && (
          <div className="compta-doc-mentions" style={{ color: colorSecondary }}>
            {mentionsCorps}
          </div>
        )}

        {/* Pied de page */}
        <div className="compta-doc-footer" style={{ borderTopColor: colorPrimary }}>
          {piedDePage1 ? (
            <p style={{ color: colorSecondary }}>{piedDePage1}</p>
          ) : (
            <p style={{ color: '#999' }}>{cabinet.nom} — SIRET {cabinet.siret} — {cabinet.tvaIntra}</p>
          )}
          {piedDePage2 ? (
            <p style={{ color: colorSecondary }}>{piedDePage2}</p>
          ) : (
            <p style={{ color: '#999' }}>{cabinet.adresse}, {cabinet.codePostal} {cabinet.ville} — {cabinet.telephone}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default DocumentPreview;
