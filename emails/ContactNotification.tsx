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

interface ContactNotificationProps {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  baseUrl: string;
}

export default function ContactNotification({
  firstName,
  lastName,
  email,
  phone,
  subject,
  message,
  baseUrl,
}: ContactNotificationProps) {
  return (
    <Html lang="pl">
      <Head />
      <Preview>
        Nowe zapytanie: {subject} — {firstName} {lastName}
      </Preview>
      <Body style={body}>
        {/* Header */}
        <Section style={header}>
          <Container style={headerInner}>
            <Row>
              <Column>
                <Img
                  src={`${baseUrl}/logo-full.png`}
                  alt="Kancelaria Marzena Stanikowska"
                  height={40}
                  style={logo}
                />
              </Column>
              <Column style={badgeCol}>
                <Text style={badge}>Nowe zapytanie</Text>
              </Column>
            </Row>
          </Container>
        </Section>

        <Container style={container}>
          <Section style={goldBar} />

          <Section style={content}>
            <Text style={heading}>
              Formularz kontaktowy — nowa wiadomość
            </Text>
            <Text style={subheading}>
              Ktoś wypełnił formularz na stronie kancelarii. Poniżej znajdziesz szczegóły
              zgłoszenia.
            </Text>

            {/* Details table */}
            <Section style={detailsBox}>
              <Row style={detailRow}>
                <Column style={labelCol}>
                  <Text style={label}>Imię i nazwisko</Text>
                </Column>
                <Column>
                  <Text style={value}>
                    {firstName} {lastName}
                  </Text>
                </Column>
              </Row>
              <Hr style={rowSep} />
              <Row style={detailRow}>
                <Column style={labelCol}>
                  <Text style={label}>Adres e-mail</Text>
                </Column>
                <Column>
                  <Text style={value}>{email}</Text>
                </Column>
              </Row>
              {phone && (
                <>
                  <Hr style={rowSep} />
                  <Row style={detailRow}>
                    <Column style={labelCol}>
                      <Text style={label}>Telefon</Text>
                    </Column>
                    <Column>
                      <Text style={value}>{phone}</Text>
                    </Column>
                  </Row>
                </>
              )}
              <Hr style={rowSep} />
              <Row style={detailRow}>
                <Column style={labelCol}>
                  <Text style={label}>Temat sprawy</Text>
                </Column>
                <Column>
                  <Text style={subjectValue}>{subject}</Text>
                </Column>
              </Row>
            </Section>

            {/* Message */}
            <Text style={messageLabel}>Treść wiadomości</Text>
            <Section style={messageBox}>
              <Text style={messageText}>{message}</Text>
            </Section>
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
  padding: "20px 0",
};

const headerInner: React.CSSProperties = {
  maxWidth: "600px",
  padding: "0 32px",
};

const logo: React.CSSProperties = {
  display: "block",
};

const badgeCol: React.CSSProperties = {
  textAlign: "right",
  verticalAlign: "middle",
};

const badge: React.CSSProperties = {
  display: "inline-block",
  backgroundColor: gold,
  color: navy,
  fontSize: "11px",
  fontWeight: "700",
  padding: "4px 10px",
  borderRadius: "20px",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
  margin: 0,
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
  padding: "36px 40px 32px",
};

const heading: React.CSSProperties = {
  fontSize: "20px",
  fontWeight: "700",
  color: navy,
  margin: "0 0 8px",
};

const subheading: React.CSSProperties = {
  fontSize: "14px",
  color: "#6b7280",
  margin: "0 0 28px",
  lineHeight: "1.5",
};

const detailsBox: React.CSSProperties = {
  backgroundColor: "#f8f7f4",
  borderRadius: "8px",
  padding: "4px 24px",
  marginBottom: "28px",
};

const detailRow: React.CSSProperties = {
  padding: "4px 0",
};

const labelCol: React.CSSProperties = {
  width: "140px",
  verticalAlign: "top",
};

const label: React.CSSProperties = {
  fontSize: "12px",
  fontWeight: "600",
  color: "#9ca3af",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
  margin: "12px 0",
};

const value: React.CSSProperties = {
  fontSize: "14px",
  color: navy,
  fontWeight: "500",
  margin: "12px 0",
};

const subjectValue: React.CSSProperties = {
  ...value,
  color: gold,
  fontWeight: "700",
};

const rowSep: React.CSSProperties = {
  borderColor: "#e5e2d9",
  margin: 0,
};

const messageLabel: React.CSSProperties = {
  fontSize: "12px",
  fontWeight: "600",
  color: "#9ca3af",
  textTransform: "uppercase",
  letterSpacing: "0.05em",
  margin: "0 0 10px",
};

const messageBox: React.CSSProperties = {
  backgroundColor: "#f8f7f4",
  borderLeft: `3px solid ${gold}`,
  borderRadius: "6px",
  padding: "16px 20px",
};

const messageText: React.CSSProperties = {
  fontSize: "14px",
  lineHeight: "1.7",
  color: "#374151",
  margin: 0,
  whiteSpace: "pre-wrap",
};

const footer: React.CSSProperties = {
  backgroundColor: navy,
  padding: "24px 40px 28px",
  borderRadius: "0 0 8px 8px",
};

const footerHr: React.CSSProperties = {
  borderColor: "#1e3050",
  margin: "0 0 14px",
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
  margin: "8px 0 0",
  textAlign: "center",
};
