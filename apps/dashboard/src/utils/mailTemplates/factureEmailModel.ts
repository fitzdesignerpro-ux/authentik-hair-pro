// utils/emailTemplates/factureEmailModel.ts
export const factureEmailModel = (
  clientName: string,
  companyName: string,
  factureNumero: string,
  factureDate: string,
  factureMontant: string,
  dateEcheance: string,
  companyContactEmail: string,
  companyPhone?: string,
  conditionsPaiement?: string,
  statutFacture?: string
) => {
  const statutColor = statutFacture === 'payée' ? '#10B981' : 
                     statutFacture === 'partiellement_payée' ? '#F59E0B' : 
                     statutFacture === 'annulée' ? '#EF4444' : 
                     '#3B82F6';
  
  const statutLabel = statutFacture === 'payée' ? 'PAYÉE' :
                     statutFacture === 'partiellement_payée' ? 'PARTIELLEMENT PAYÉE' :
                     statutFacture === 'validée' ? 'VALIDÉE' :
                     statutFacture === 'brouillon' ? 'BROUILLON' :
                     statutFacture === 'annulée' ? 'ANNULÉE' :
                     'EN ATTENTE';

  return {
    html: `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <title>Facture ${factureNumero} - ${companyName}</title>
  <style>
    body {
      font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
      background-color: #f9f9f9;
      margin: 0;
      padding: 0;
      color: #333;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background: #fff;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    }
    .header {
      background: linear-gradient(135deg, #1E40AF, #3B82F6);
      color: white;
      text-align: center;
      padding: 30px 20px;
      position: relative;
    }
    .header h1 {
      margin: 0;
      font-size: 26px;
    }
    .header .subtitle {
      font-size: 16px;
      opacity: 0.9;
      margin-top: 8px;
    }
    .status-badge {
      position: absolute;
      top: 20px;
      right: 20px;
      background: ${statutColor};
      color: white;
      padding: 6px 16px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
      text-transform: uppercase;
    }
    .content {
      padding: 30px;
      line-height: 1.6;
    }
    .facture-info {
      background: #f0f9ff;
      border: 1px solid #bae6fd;
      border-radius: 8px;
      padding: 20px;
      margin: 20px 0;
    }
    .facture-info-item {
      display: flex;
      justify-content: space-between;
      margin-bottom: 12px;
      padding-bottom: 12px;
      border-bottom: 1px solid #dbeafe;
    }
    .facture-info-item:last-child {
      border-bottom: none;
      margin-bottom: 0;
      padding-bottom: 0;
    }
    .facture-info-label {
      font-weight: 600;
      color: #4b5563;
    }
    .facture-info-value {
      font-weight: 700;
      color: #1E40AF;
    }
    .pdf-card {
      background: #f8fafc;
      border: 2px dashed #cbd5e1;
      border-radius: 10px;
      padding: 25px;
      text-align: center;
      margin: 25px 0;
    }
    .pdf-icon {
      font-size: 48px;
      color: #EF4444;
      margin-bottom: 10px;
    }
    .pdf-filename {
      font-weight: 600;
      color: #1E40AF;
      font-size: 16px;
      margin: 10px 0;
    }
    .pdf-note {
      font-size: 14px;
      color: #6b7280;
      margin-top: 10px;
    }
    .payment-info {
      background: #f0fdf4;
      border: 1px solid #bbf7d0;
      border-radius: 8px;
      padding: 20px;
      margin: 20px 0;
    }
    .payment-info h3 {
      color: #059669;
      margin-top: 0;
    }
    .reminder {
      background: #fff7ed;
      border: 1px solid #fed7aa;
      border-radius: 8px;
      padding: 15px;
      margin: 20px 0;
      border-left: 4px solid #F59E0B;
    }
    .contact-info {
      background: #f5f3ff;
      border: 1px solid #ddd6fe;
      border-radius: 8px;
      padding: 16px;
      margin: 20px 0;
    }
    .contact-info p {
      margin: 6px 0;
    }
    .urgent-badge {
      background: #fef3c7;
      color: #92400e;
      padding: 4px 12px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 600;
      display: inline-block;
      margin-left: 10px;
    }
    .footer {
      background: #f8f9fa;
      text-align: center;
      padding: 20px;
      font-size: 14px;
      color: #666;
      border-top: 1px solid #e5e7eb;
    }
    .download-btn {
      display: inline-block;
      background: linear-gradient(135deg, #1E40AF, #3B82F6);
      color: white;
      padding: 12px 28px;
      text-decoration: none;
      border-radius: 8px;
      font-weight: 600;
      font-size: 15px;
      margin: 10px 0;
      transition: transform 0.2s, box-shadow 0.2s;
    }
    .download-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 4px 12px rgba(59, 130, 246, 0.3);
    }
    .due-date {
      color: #DC2626;
      font-weight: 700;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <div class="status-badge">${statutLabel}</div>
      <h1>Facture ${factureNumero}</h1>
      <p class="subtitle">${companyName}</p>
    </div>
    <div class="content">
      <p>Bonjour <strong>${clientName}</strong>,</p>
      <p>Veuillez trouver ci-joint votre facture <strong>${factureNumero}</strong> pour règlement.</p>
      
      <div class="facture-info">
        <div class="facture-info-item">
          <span class="facture-info-label">Numéro de facture :</span>
          <span class="facture-info-value">${factureNumero}</span>
        </div>
        <div class="facture-info-item">
          <span class="facture-info-label">Date d'émission :</span>
          <span class="facture-info-value">${factureDate}</span>
        </div>
        <div class="facture-info-item">
          <span class="facture-info-label">Montant TTC :</span>
          <span class="facture-info-value">${factureMontant}</span>
        </div>
        <div class="facture-info-item">
          <span class="facture-info-label">Date d'échéance :</span>
          <span class="facture-info-value">
            <span class="due-date">${dateEcheance}</span>
            <span class="urgent-badge">À PAYER</span>
          </span>
        </div>
      </div>

      <div class="pdf-card">
        <div class="pdf-icon">📄</div>
        <div class="pdf-filename">facture-${factureNumero}.pdf</div>
        <p class="pdf-note">Votre facture est disponible en pièce jointe de cet email.</p>
        <p><strong>⚠️ Conservez ce document pour votre comptabilité.</strong></p>
      </div>

      ${conditionsPaiement ? `
      <div class="payment-info">
        <h3>📋 Conditions de paiement</h3>
        <p>${conditionsPaiement}</p>
      </div>
      ` : ''}

      ${dateEcheance ? `
      <div class="reminder">
        <strong>📅 Rappel d'échéance :</strong>
        <p>La date limite de paiement est fixée au <strong>${dateEcheance}</strong>.</p>
        <p>Pour éviter tout retard, veuillez procéder au règlement avant cette date.</p>
      </div>
      ` : ''}

      <div class="contact-info">
        <p><strong>📧 Service facturation :</strong></p>
        <p>Email : <a href="mailto:${companyContactEmail}" style="color:#1E40AF;">${companyContactEmail}</a></p>
        ${companyPhone ? `<p>Téléphone : <a href="tel:${companyPhone}" style="color:#1E40AF;">${companyPhone}</a></p>` : ''}
        <p>En cas de question sur votre facture, n'hésitez pas à nous contacter.</p>
      </div>

      <p>Nous vous remercions de votre confiance et restons à votre disposition pour toute information complémentaire.</p>

      <div style="margin-top:30px;border-top:1px solid #e5e7eb;padding-top:15px;">
        <p><strong>Cordialement,</strong><br>Le service facturation de ${companyName}</p>
      </div>
    </div>
    <div class="footer">
      <p>© ${new Date().getFullYear()} ${companyName} — Tous droits réservés.</p>
      <p>Cet email contient votre facture n°${factureNumero} en pièce jointe.</p>
      <p style="font-size:12px;color:#9ca3af;">Référence : FACT-${factureNumero}-${new Date().getFullYear()}</p>
    </div>
  </div>
</body>
</html>
`,

    text: `
FACTURE ${factureNumero} - ${companyName}
========================================

Bonjour ${clientName},

Veuillez trouver ci-joint votre facture ${factureNumero} pour règlement.

INFORMATIONS DE LA FACTURE :
• Numéro : ${factureNumero}
• Date d'émission : ${factureDate}
• Montant TTC : ${factureMontant}
• Date d'échéance : ${dateEcheance} (À PAYER)
• Statut : ${statutLabel}

VOTRE FACTURE EST EN PIÈCE JOINTE :
Fichier : facture-${factureNumero}.pdf
⚠️ Conservez ce document pour votre comptabilité.

${conditionsPaiement ? `CONDITIONS DE PAIEMENT :\n${conditionsPaiement}\n` : ''}

${dateEcheance ? `📅 RAPPEL D'ÉCHÉANCE :\nLa date limite de paiement est le ${dateEcheance}.\nPour éviter tout retard, veuillez procéder au règlement avant cette date.\n` : ''}

SERVICE FACTURATION :
📧 ${companyContactEmail}
${companyPhone ? `📞 ${companyPhone}` : ''}

En cas de question sur votre facture, n'hésitez pas à nous contacter.

Nous vous remercions de votre confiance.

Cordialement,
Le service facturation de ${companyName}

---
© ${new Date().getFullYear()} ${companyName}
Référence : FACT-${factureNumero}-${new Date().getFullYear()}
Cet email contient votre facture en pièce jointe.
`
  }
};