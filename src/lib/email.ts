import { Resend } from "resend";
import { KANZLEI } from "./constants";

const fromEmail = "akteneinsicht.io <noreply@akteneinsicht.io>";

function getResend() {
  return new Resend(process.env.RESEND_API_KEY);
}

interface OrderData {
  orderNumber: string;
  firstName: string;
  lastName: string;
  email: string;
  category: string;
  authorityName?: string;
  companyName?: string;
  authorityCity?: string;
}

export async function sendKanzleiNotification(
  order: OrderData,
  schriftsatzPdf: Buffer,
  vollmachtPdf: Buffer
) {
  const behorde = order.authorityName || order.companyName || "N/A";
  const subject = `Neuer Akteneinsichtsauftrag ${order.orderNumber} - ${order.lastName} - ${behorde}`;

  await getResend().emails.send({
    from: fromEmail,
    to: process.env.KANZLEI_EMAIL || KANZLEI.email,
    subject,
    html: `
      <h2>Neuer Akteneinsichtsauftrag</h2>
      <p><strong>Auftragsnummer:</strong> ${order.orderNumber}</p>
      <p><strong>Mandant:</strong> ${order.firstName} ${order.lastName}</p>
      <p><strong>E-Mail:</strong> ${order.email}</p>
      <p><strong>Kategorie:</strong> ${order.category}</p>
      <p><strong>Behörde/Institution:</strong> ${behorde}</p>
      ${order.authorityCity ? `<p><strong>Stadt:</strong> ${order.authorityCity}</p>` : ""}
      <p>Schriftsatz und Vollmacht sind als PDF beigefügt.</p>
    `,
    attachments: [
      {
        filename: `Schriftsatz_${order.orderNumber}.pdf`,
        content: schriftsatzPdf,
      },
      {
        filename: `Vollmacht_${order.orderNumber}.pdf`,
        content: vollmachtPdf,
      },
    ],
  });
}

export async function sendClientConfirmation(order: OrderData) {
  await getResend().emails.send({
    from: fromEmail,
    to: order.email,
    subject: `Ihre Akteneinsicht wurde beauftragt - ${order.orderNumber}`,
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background: #1a365d; padding: 20px; text-align: center;">
          <h1 style="color: #ffffff; margin: 0; font-size: 20px;">akteneinsicht.io</h1>
          <p style="color: #b8860b; margin: 5px 0 0; font-size: 12px;">${KANZLEI.name}</p>
        </div>
        <div style="padding: 30px 20px;">
          <h2 style="color: #1a365d;">Vielen Dank für Ihren Auftrag!</h2>
          <p>Sehr geehrte/r ${order.firstName} ${order.lastName},</p>
          <p>Ihr Akteneinsichtsauftrag wurde erfolgreich entgegengenommen.</p>
          <div style="background: #e8f4f8; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p style="margin: 5px 0;"><strong>Auftragsnummer:</strong> ${order.orderNumber}</p>
            <p style="margin: 5px 0;"><strong>Behörde/Institution:</strong> ${order.authorityName || order.companyName || "N/A"}</p>
          </div>
          <p>Wir werden die Akteneinsicht umgehend bei der zuständigen Stelle beantragen.</p>
          <p><strong>Die Akte wird nach Eingang eingescannt und Ihnen verschlüsselt per E-Mail zugesandt.</strong></p>
          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 20px 0;">
          <p style="font-size: 13px; color: #6b7280;">
            ${KANZLEI.name}<br>
            ${KANZLEI.street}<br>
            ${KANZLEI.postalCode} ${KANZLEI.city}<br>
            Tel: ${KANZLEI.phone}<br>
            E-Mail: ${KANZLEI.email}
          </p>
        </div>
      </div>
    `,
  });
}
