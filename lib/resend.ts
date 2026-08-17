import { Resend } from "resend";

export function getResend() {
  return new Resend(process.env.RESEND_API_KEY);
}

export async function sendInterestEmail({
  sellerEmail,
  sellerName,
  listingTitle,
  buyerEmail,
  message,
}: {
  sellerEmail: string;
  sellerName: string;
  listingTitle: string;
  buyerEmail: string;
  message: string | null;
}) {
  const resend = getResend();

  await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL!,
    to: sellerEmail,
    replyTo: buyerEmail,
    subject: `Someone wants your listing: ${listingTitle}`,
    text: [
      `Hi ${sellerName},`,
      "",
      `Someone on BGC Flea is interested in your listing "${listingTitle}".`,
      "",
      `Buyer email: ${buyerEmail}`,
      message ? `Message: ${message}` : null,
      "",
      `Reply directly to this email to reach them.`,
    ]
      .filter((line) => line !== null)
      .join("\n"),
  });
}
