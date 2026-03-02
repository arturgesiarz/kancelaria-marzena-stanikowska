import {
  Body,
  Column,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Preview,
  Row,
  Section,
  Text,
} from "@react-email/components";

interface ContactConfirmationProps {
  firstName: string;
  lastName: string;
  subject: string;
  baseUrl: string;
}

export default function ContactConfirmation({
  firstName,
  lastName,
  subject,
  baseUrl,
}: ContactConfirmationProps) {
  return (
    <Html lang="pl">
      <Head />
      <Preview>Dziękujemy za kontakt, {firstName}! Odezwiemy się wkrótce.</Preview>
      <Body style={body}>
        {/* Header */}
        <Section style={header}>
          <Container style={headerInner}>
            <Img
              src={`${baseUrl}/logo-full.png`}
              alt="Kancelaria Marzena Stanikowska"
              height={48}
              style={logo}
            />
          </Container>
        </Section>

        {/* Main content */}
        <Container style={container}>
          <Section style={goldBar} />

          <Section style={content}>
            <Text style={greeting}>
              Szanowna/Szanowny Pani/Panie {firstName} {lastName},
            </Text>
            <Text style={paragraph}>
              Dziękujemy za skontaktowanie się z Kancelarią Radcy Prawnego Marzeny Stanikowskiej.
              Twoja wiadomość w sprawie <strong style={highlight}>„{subject}&#34;</strong> dotarła do
              nas i zostanie rozpatrzona tak szybko, jak to możliwe.
            </Text>
            <Text style={paragraph}>
              Zazwyczaj odpowiadamy w ciągu 1–2 dni roboczych. W pilnych sprawach zapraszamy
              do kontaktu telefonicznego.
            </Text>

            {/* Info box */}
            <Section style={infoBox}>
              <Row>
                <Column style={infoIcon}>
                  <Text style={iconText}>📞</Text>
                </Column>
                <Column>
                  <Text style={infoLabel}>Telefon</Text>
                  <Text style={infoValue}>+48 883 900 019</Text>
                </Column>
              </Row>
              <Hr style={infoSep} />
              <Row>
                <Column style={infoIcon}>
                  <Text style={iconText}>✉️</Text>
                </Column>
                <Column>
                  <Text style={infoLabel}>E-mail</Text>
                  <Text style={infoValue}>kancelaria@marzena-stanikowska.pl</Text>
                </Column>
              </Row>
              <Hr style={infoSep} />
              <Row>
                <Column style={infoIcon}>
                  <Text style={iconText}>🕐</Text>
                </Column>
                <Column>
                  <Text style={infoLabel}>Godziny przyjęć</Text>
                  <Text style={infoValue}>Pon – Pt: 9:00 – 18:00</Text>
                </Column>
              </Row>
            </Section>

            <Text style={paragraph}>
              Z poważaniem,
            </Text>
            <Text style={signature}>
              Marzena Stanikowska
              <br />
              <span style={signatureTitle}>Radca Prawny</span>
            </Text>
          </Section>

          {/* Footer */}
          <Section style={footer}>
            <Hr style={footerHr} />
            <Text style={footerText}>
              Kancelaria Radcy Prawnego Marzena Stanikowska
            </Text>
            <Text style={footerText}>
              ul. Henryka Sienkiewicza 13/13C, 97-000 Piotrków Trybunalski
            </Text>
            <Text style={footerMuted}>
              Ta wiadomość została wygenerowana automatycznie w odpowiedzi na Twoje zgłoszenie.
              Prosimy nie odpowiadać bezpośrednio na ten e-mail.
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

// ─── Styles ────────────────────────────────────────────────────────────────────

const navy = "#0a1628";
const gold = "#c9a84c";

const body: React.CSSProperties = {
  backgroundColor: "#f5f3ef",
  fontFamily: "'Helvetica Neue', Helvetica, Arial, sans-serif",
  margin: 0,
  padding: 0,
};

const header: React.CSSProperties = {
  backgroundColor: navy,
  padding: "24px 0",
};

const headerInner: React.CSSProperties = {
  maxWidth: "600px",
  padding: "0 32px",
};

const logo: React.CSSProperties = {
  display: "block",
};

const container: React.CSSProperties = {
  maxWidth: "600px",
  margin: "0 auto",
  backgroundColor: "#ffffff",
  borderRadius: "0 0 8px 8px",
  overflow: "hidden",
};

const goldBar: React.CSSProperties = {
  backgroundColor: gold,
  height: "4px",
};

const content: React.CSSProperties = {
  padding: "40px 40px 32px",
};

const greeting: React.CSSProperties = {
  fontSize: "18px",
  fontWeight: "600",
  color: navy,
  margin: "0 0 20px",
};

const paragraph: React.CSSProperties = {
  fontSize: "15px",
  lineHeight: "1.65",
  color: "#374151",
  margin: "0 0 16px",
};

const highlight: React.CSSProperties = {
  color: gold,
};

const infoBox: React.CSSProperties = {
  backgroundColor: "#f8f7f4",
  borderLeft: `3px solid ${gold}`,
  borderRadius: "6px",
  padding: "20px 24px",
  margin: "28px 0",
};

const infoIcon: React.CSSProperties = {
  width: "32px",
  verticalAlign: "middle",
};

const iconText: React.CSSProperties = {
  margin: 0,
  fontSize: "16px",
};

const infoLabel: React.CSSProperties = {
  fontSize: "11px",
  fontWeight: "600",
  color: "#9ca3af",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
  margin: "0 0 2px",
};

const infoValue: React.CSSProperties = {
  fontSize: "14px",
  fontWeight: "500",
  color: navy,
  margin: 0,
};

const infoSep: React.CSSProperties = {
  borderColor: "#e5e2d9",
  margin: "12px 0",
};

const signature: React.CSSProperties = {
  fontSize: "15px",
  fontWeight: "600",
  color: navy,
  margin: "8px 0 0",
  lineHeight: "1.5",
};

const signatureTitle: React.CSSProperties = {
  fontSize: "13px",
  fontWeight: "400",
  color: gold,
};

const footer: React.CSSProperties = {
  backgroundColor: navy,
  padding: "24px 40px 28px",
  borderRadius: "0 0 8px 8px",
};

const footerHr: React.CSSProperties = {
  borderColor: "#1e3050",
  margin: "0 0 16px",
};

const footerText: React.CSSProperties = {
  fontSize: "13px",
  color: "#94a3b8",
  margin: "0 0 4px",
  textAlign: "center",
};

const footerMuted: React.CSSProperties = {
  fontSize: "11px",
  color: "#475569",
  margin: "12px 0 0",
  textAlign: "center",
  lineHeight: "1.5",
};
