/**
 * Template HTML de l'email d'invitation envoyé aux nouveaux employés
 */
function getInvitationEmail({ prenom, adminNom, cabinetNom, lienInvitation }) {
  return `<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body style="margin:0;padding:0;background-color:#f4f4f4;font-family:Arial,Helvetica,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color:#f4f4f4;padding:40px 0;">
    <tr>
      <td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background-color:#ffffff;border-radius:8px;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.08);">

          <!-- Header noir avec logo -->
          <tr>
            <td style="background-color:#1a1a1a;padding:40px 0;text-align:center;">
              <span style="font-family:Georgia,serif;font-size:36px;font-weight:bold;color:#00815d;font-style:italic;">P</span><span style="font-family:Georgia,serif;font-size:28px;font-weight:bold;color:#ffffff;">roduct</span>
            </td>
          </tr>

          <!-- Titre -->
          <tr>
            <td style="padding:40px 40px 10px;text-align:center;">
              <h1 style="font-size:24px;color:#1a1a1a;margin:0;">Vous &ecirc;tes invit&eacute;s chez Product !</h1>
            </td>
          </tr>

          <!-- Illustration (emoji placeholder) -->
          <tr>
            <td style="padding:20px 0;text-align:center;">
              <span style="font-size:64px;">&#9993;&#127881;</span>
            </td>
          </tr>

          <!-- Corps du message -->
          <tr>
            <td style="padding:0 40px 20px;font-size:15px;line-height:1.6;color:#333;">
              <p>Bonjour <strong>${prenom}</strong>,</p>
              <p>Bienvenue dans Product. <strong>${adminNom}</strong> vous invite &agrave; rejoindre <strong>${cabinetNom}</strong> dans Product. Si vous avez des questions, contactez votre responsable.</p>
              <p>Pour acc&eacute;der &agrave; Product, vous devez vous connecter avec l'adresse e-mail et le mot de passe que vous utilisez pour votre compte.</p>
            </td>
          </tr>

          <!-- Bouton CTA -->
          <tr>
            <td style="padding:10px 40px 30px;text-align:center;">
              <a href="${lienInvitation}" style="display:inline-block;background-color:#00815d;color:#ffffff;padding:14px 32px;border-radius:6px;text-decoration:none;font-size:16px;font-weight:600;">
                Accepter l'invitation
              </a>
            </td>
          </tr>

          <!-- Lien alternatif -->
          <tr>
            <td style="padding:0 40px 20px;font-size:13px;color:#888;text-align:center;">
              <p>Ou vous pouvez copier ce lien et le coller dans votre navigateur :</p>
              <a href="${lienInvitation}" style="color:#00815d;word-break:break-all;font-size:12px;">${lienInvitation}</a>
            </td>
          </tr>

          <!-- Message post-config -->
          <tr>
            <td style="padding:10px 40px 30px;font-size:14px;color:#555;text-align:center;">
              Apr&egrave;s avoir configur&eacute; votre compte, vous pouvez utiliser ce lien pour acc&eacute;der &agrave; Product.
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:30px 0;text-align:center;border-top:1px solid #eee;">
              <span style="font-size:13px;color:#aaa;">Envoy&eacute; par </span>
              <span style="font-family:Georgia,serif;font-size:14px;font-weight:bold;color:#888;">Product</span>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

module.exports = { getInvitationEmail };
