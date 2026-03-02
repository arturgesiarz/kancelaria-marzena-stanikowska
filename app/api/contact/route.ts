import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import ContactConfirmation from "@/emails/ContactConfirmation";
import ContactNotification from "@/emails/ContactNotification";

const resend = new Resend(process.env.RESEND_API_KEY);

const RECIPIENT = "kancelaria@marzena-stanikowska.pl";
const SENDER = "Kancelaria Marzena Stanikowska <formularz@kontakt.marzena-stanikowska.pl>";
const BASE_URL = "https://marzena-stanikowska.pl";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { firstName, lastName, email, phone, subject, message } = body;

  if (!firstName || !lastName || !email || !subject || !message) {
    return NextResponse.json({ error: "Brakujące pola formularza." }, { status: 400 });
  }

  const [notification, confirmation] = await Promise.all([
    resend.emails.send({
      from: SENDER,
      to: [RECIPIENT],
      subject: `[Formularz] ${subject} — ${firstName} ${lastName}`,
      react: ContactNotification({ firstName, lastName, email, phone, subject, message, baseUrl: BASE_URL }),
    }),
    resend.emails.send({
      from: SENDER,
      to: [email],
      subject: "Dziękujemy za kontakt – Kancelaria Marzena Stanikowska",
      react: ContactConfirmation({ firstName, lastName, subject, baseUrl: BASE_URL }),
    }),
  ]);

  if (notification.error) {
    console.error("[Resend] notification:", notification.error);
    return NextResponse.json({ error: "Nie udało się wysłać wiadomości." }, { status: 500 });
  }
  if (confirmation.error) {
    console.error("[Resend] confirmation:", confirmation.error);
  }

  return NextResponse.json({ id: notification.data?.id });
}
