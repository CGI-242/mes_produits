const nodemailer = require('nodemailer');
const { getInvitationEmail, getOtpEmail, getResetPasswordEmail } = require('./emailTemplate');

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp.gmail.com',
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER || '',
    pass: process.env.SMTP_PASS || '',
  },
});

async function envoyerInvitation({ email, prenom, adminNom, cabinetNom }) {
  if (!process.env.SMTP_USER) {
    console.log(`[Email] SMTP non configuré - invitation pour ${email} non envoyée`);
    return false;
  }

  const lienInvitation = `${process.env.APP_URL || 'http://localhost:3000'}`;
  const html = getInvitationEmail({ prenom, adminNom, cabinetNom, lienInvitation });

  try {
    await transporter.sendMail({
      from: `"Product - Notifications" <${process.env.SMTP_USER}>`,
      to: email,
      subject: 'Votre nouveau compte Product',
      html,
    });
    console.log(`[Email] Invitation envoyée à ${email}`);
    return true;
  } catch (err) {
    console.error(`[Email] Erreur envoi à ${email}:`, err.message);
    return false;
  }
}

async function envoyerOtp({ email, prenom, code }) {
  if (!process.env.SMTP_USER) {
    console.log(`[Email] SMTP non configuré - code OTP pour ${email}: ${code}`);
    return false;
  }

  const html = getOtpEmail({ prenom, code });

  try {
    await transporter.sendMail({
      from: `"Product - Notifications" <${process.env.SMTP_USER}>`,
      to: email,
      subject: 'Votre code de vérification Product',
      html,
    });
    console.log(`[Email] Code OTP envoyé à ${email}`);
    return true;
  } catch (err) {
    console.error(`[Email] Erreur envoi OTP à ${email}:`, err.message);
    return false;
  }
}

async function envoyerResetPassword({ email, prenom, code }) {
  if (!process.env.SMTP_USER) {
    console.log(`[Email] SMTP non configuré - code reset pour ${email}: ${code}`);
    return false;
  }

  const html = getResetPasswordEmail({ prenom, code });

  try {
    await transporter.sendMail({
      from: `"Product - Notifications" <${process.env.SMTP_USER}>`,
      to: email,
      subject: 'Réinitialisation de votre mot de passe Product',
      html,
    });
    console.log(`[Email] Code de reset envoyé à ${email}`);
    return true;
  } catch (err) {
    console.error(`[Email] Erreur envoi reset à ${email}:`, err.message);
    return false;
  }
}

module.exports = { envoyerInvitation, envoyerOtp, envoyerResetPassword };
