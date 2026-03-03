import React from 'react';
import useSettings from '../../../hooks/useSettings';

const MOTIFS_DEPART = [
  { raison: "Fin de période d'essai à l'initiative de l'employeur", type: 'Involuntary' },
  { raison: "Rupture anticipée d'un CDD, d'un contrat de professionnalisation, d'un contrat d'apprentissage ou d'un contrat de mission à l'initiative de l'employeur", type: 'Involuntary' },
  { raison: "Rupture anticipée d'un CDD, d'un contrat de professionnalisation, d'un contrat d'apprentissage ou d'un contrat de mission à l'initiative du salarié 038-mise à la retraite par l'employeur", type: 'Involuntary' },
  { raison: "Décès de l'employeur ou internement/conduit à un licenciement autre motif", type: 'Involuntary' },
  { raison: "Décès de l'individu", type: 'Involuntary' },
  { raison: "[FP] Révocation suite à abandon de poste", type: 'Involuntary' },
  { raison: "[FP] Révocation suite à sanction pénale", type: 'Involuntary' },
  { raison: "Fin de contrat d'apprentissage", type: 'Voluntary' },
  { raison: "Résiliation judiciaire du contrat de travail", type: 'Involuntary' },
  { raison: "Rupture de contrat de travail ou d'un contrat de mission pour force majeure ou fait du prince", type: 'Involuntary' },
  { raison: "Fin de mandat", type: 'Voluntary' },
  { raison: "Licenciement convention CATS", type: 'Involuntary' },
  { raison: "Licenciement pour faute grave", type: 'Involuntary' },
  { raison: "Licenciement pour faute lourde", type: 'Involuntary' },
  { raison: "Licenciement pour force majeure", type: 'Involuntary' },
  { raison: "Licenciement pour inaptitude physique d'origine non professionnelle", type: 'Involuntary' },
  { raison: "Licenciement pour inaptitude physique d'origine professionnelle", type: 'Involuntary' },
  { raison: "Licenciement suite à décision d'une autorité administrative", type: 'Involuntary' },
  { raison: "Rupture anticipée du contrat de travail pour arrêt de tournage", type: 'Involuntary' },
  { raison: "Rupture anticipée du contrat de travail ou d'un contrat de mission pour faute grave", type: 'Involuntary' },
  { raison: "Rupture anticipée du contrat de travail ou d'un contrat de mission pour faute lourde", type: 'Involuntary' },
  { raison: "Rupture anticipée d'un contrat de travail ou d'un contrat de mission suite à fermeture de l'établissement", type: 'Involuntary' },
  { raison: "Retrait d'enfant", type: 'Involuntary' },
  { raison: "Annulation", type: 'Involuntary' },
  { raison: "Licenciement pour motif spécifique (Article L. 2254-2 du Code du Travail)", type: 'Involuntary' },
  { raison: "Licenciement suite à liquidation judiciaire ou à redressement judiciaire", type: 'Involuntary' },
  { raison: "Licenciement suite à fermeture définitive de l'établissement", type: 'Involuntary' },
  { raison: "Licenciement pour motif économique", type: 'Involuntary' },
  { raison: "Licenciement pour fin de chantier ou d'opération", type: 'Involuntary' },
  { raison: "Licenciement pour autre motif", type: 'Involuntary' },
  { raison: "Autre fin de contrat pour motif économique", type: 'Involuntary' },
  { raison: "Rupture pour motif économique suite à l'acceptation d'un contrat de sécurisation professionnelle", type: 'Involuntary' },
  { raison: "Fin de contrat à durée déterminée ou fin d'accueil occasionnel", type: 'Voluntary' },
  { raison: "Fin de mission intérimaire", type: 'Voluntary' },
  { raison: "Rupture anticipée d'un CDD ou d'un contrat de mission en cas d'inaptitude physique constatée par le médecin du travail", type: 'Involuntary' },
  { raison: "Licenciement au titre des articles 18 et 19 de la loi n° 2017-1339 du 15 septembre 2017", type: 'Involuntary' },
  { raison: "Fin de ligne de service", type: 'Voluntary' },
  { raison: "Licenciement pour motif économique suite au refus d'un contrat de sécurisation professionnelle", type: 'Involuntary' },
  { raison: "Fin de contrat d'appui au projet d'entreprise", type: 'Involuntary' },
  { raison: "Fin d'affectation", type: 'Voluntary' },
  { raison: "Transfert du contrat de travail sans rupture du contrat vers un autre établissement pas rentré dans la DSN", type: 'Involuntary' },
  { raison: "Fin de relation avec l'employeur (autres que contrat de travail, convention ou mandat)", type: 'Involuntary' },
  { raison: "Autre", type: 'Involuntary' },
  { raison: "Fin de période d'essai à l'initiative du salarié", type: 'Voluntary' },
  { raison: "Départ à la retraite à l'initiative du salarié", type: 'Voluntary' },
  { raison: "Rupture conventionnelle", type: 'Voluntary' },
  { raison: "Prise d'acte de la rupture de contrat de travail 059-démission", type: 'Voluntary' },
  { raison: "Rupture d'un commun accord du CDD, d'un contrat de professionnalisation, du contrat d'apprentissage ou d'un contrat de mission", type: 'Voluntary' },
  { raison: "Mutation au sein du même groupe ou extérieure au groupe pour les secteurs d'activité autorisés (gardiennage, ménage, restauration, etc.) sans rupture du contrat", type: 'Voluntary' },
  { raison: "Rupture conventionnelle collective", type: 'Voluntary' },
  { raison: "Rupture amiable dans le cadre d'un congé de mobilité", type: 'Voluntary' },
  { raison: "Rupture dans le cadre d'un accord de performance collective", type: 'Voluntary' },
  { raison: "Rupture d'un commun accord pour entrée en PAP", type: 'Voluntary' },
];

const defaultData = { motifs: MOTIFS_DEPART };

function DonneesMotifsDeparts({ cabinetId }) {
  const { data, loading } = useSettings('motifs-departs', cabinetId, defaultData);

  if (loading) {
    return <div>Chargement...</div>;
  }

  return (
    <div>
      <h2>Motifs de départs</h2>
      <p className="settings-description">Vous pouvez créer des motifs de départ sur cette page</p>
      <table className="settings-table">
        <thead>
          <tr><th>Raison</th><th>Type</th><th>Actions</th></tr>
        </thead>
        <tbody>
          {data.motifs.map((m, i) => (
            <tr key={i}>
              <td>{m.raison}</td>
              <td>{m.type}</td>
              <td><button className="action-btn" style={{ fontSize: '14px' }}>&#8693;</button></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default DonneesMotifsDeparts;
