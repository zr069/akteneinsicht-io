import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  renderToBuffer,
  Font,
} from "@react-pdf/renderer";
import { KANZLEI } from "./constants";
import { formatDate, getSalutationText, getTitleText } from "./utils";

Font.register({
  family: "Helvetica",
  fonts: [
    { src: "Helvetica" },
    { src: "Helvetica-Bold", fontWeight: "bold" },
  ],
});

const styles = StyleSheet.create({
  page: {
    padding: 60,
    fontSize: 11,
    fontFamily: "Helvetica",
    lineHeight: 1.5,
  },
  header: {
    marginBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#1a365d",
    paddingBottom: 10,
  },
  kanzleiName: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#1a365d",
  },
  kanzleiDetails: {
    fontSize: 9,
    color: "#666",
    marginTop: 3,
  },
  separator: {
    borderBottomWidth: 0.5,
    borderBottomColor: "#999",
    marginVertical: 10,
  },
  recipient: {
    marginTop: 20,
    marginBottom: 5,
  },
  date: {
    textAlign: "right" as const,
    marginBottom: 20,
  },
  subject: {
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center" as const,
    fontSize: 13,
    letterSpacing: 3,
  },
  body: {
    marginBottom: 10,
  },
  signature: {
    marginTop: 30,
  },
  signatureName: {
    fontWeight: "bold",
  },
  anlage: {
    marginTop: 20,
    fontSize: 10,
    color: "#666",
  },
  vollmachtTitle: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center" as const,
    letterSpacing: 5,
    marginBottom: 30,
    marginTop: 40,
  },
  vollmachtSection: {
    marginBottom: 15,
  },
  listItem: {
    marginLeft: 20,
    marginBottom: 3,
  },
  electronicNote: {
    marginTop: 30,
    fontSize: 9,
    color: "#666",
    fontStyle: "italic" as const,
  },
});

interface OrderForPdf {
  salutation?: string;
  title?: string;
  firstName: string;
  lastName: string;
  birthDate: string;
  birthPlace?: string;
  street: string;
  postalCode: string;
  city: string;
  authorityName?: string;
  authorityCity?: string;
  caseReference?: string;
  companyName?: string;
}

function SchriftsatzDocument({ order }: { order: OrderForPdf }) {
  const salutationText = getSalutationText(order.salutation || "");
  const titleText = getTitleText(order.title);
  const fullName = [titleText, order.firstName, order.lastName]
    .filter(Boolean)
    .join(" ");
  const behorde = order.authorityName || order.companyName || "Zuständige Stelle";
  const aktenzeichen = order.caseReference || "wird dort geführt";
  const today = formatDate(new Date());
  const salutationPrefix =
    order.salutation === "herr"
      ? "des"
      : order.salutation === "frau"
      ? "der"
      : "des/der";

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.kanzleiName}>{KANZLEI.name}</Text>
          <Text style={styles.kanzleiDetails}>
            {KANZLEI.street} · {KANZLEI.postalCode} {KANZLEI.city}
          </Text>
          <Text style={styles.kanzleiDetails}>
            Tel: {KANZLEI.phone} · Fax: {KANZLEI.fax} · E-Mail: {KANZLEI.email}
          </Text>
        </View>

        <View style={styles.recipient}>
          <Text>{behorde}</Text>
          {order.authorityCity && <Text>{order.authorityCity}</Text>}
        </View>

        <Text style={{ fontSize: 9, color: "#666", marginBottom: 5 }}>
          Per beA / Per Post
        </Text>

        <Text style={styles.date}>{today}</Text>

        <Text style={styles.body}>Sehr geehrte Damen und Herren,</Text>

        <Text style={styles.body}>
          hiermit zeigen wir an, dass wir die rechtlichen Interessen{" "}
          {salutationPrefix}
        </Text>

        <Text style={{ fontWeight: "bold", marginBottom: 5 }}>
          {salutationText} {fullName}
        </Text>
        <Text style={styles.body}>
          geb. am {formatDate(order.birthDate)}
          {order.birthPlace ? ` in ${order.birthPlace}` : ""}
        </Text>
        <Text style={styles.body}>
          wohnhaft: {order.street}, {order.postalCode} {order.city}
        </Text>

        <Text style={styles.body}>
          vertreten. Ordnungsgemäße Bevollmächtigung wird anwaltlich versichert.
          Vollmacht ist beigefügt.
        </Text>

        <Text style={{ marginBottom: 5 }}>Im Verfahren</Text>
        <Text style={{ fontWeight: "bold", marginBottom: 10 }}>
          Aktenzeichen: {aktenzeichen}
        </Text>

        <Text style={styles.body}>
          wird namens und im Auftrag {salutationPrefix} {fullName} hiermit
        </Text>

        <Text style={styles.subject}>A K T E N E I N S I C H T</Text>

        <Text style={styles.body}>
          in die Akten nebst etwaiger Verfahrensakten einschließlich
          Sonderbände, sämtliche Beiakten, beigezogene Akten anderer Behörden,
          Beweismittelordner nebst Spurenakten und sonstige Beweisstücke
          beantragt.
        </Text>

        <Text style={styles.body}>
          Wir bitten um Übersendung der Akte in eingescannter Form an:
        </Text>
        <Text style={{ fontWeight: "bold", marginBottom: 15 }}>
          {KANZLEI.email}
        </Text>

        <Text style={styles.body}>Mit freundlichen Grüßen</Text>

        <View style={styles.signature}>
          <Text style={styles.signatureName}>Dr. Sarafi</Text>
          <Text>Rechtsanwalt</Text>
        </View>

        <Text style={styles.anlage}>Anlage: Vollmacht</Text>
      </Page>
    </Document>
  );
}

function VollmachtDocument({ order }: { order: OrderForPdf }) {
  const titleText = getTitleText(order.title);
  const fullName = [titleText, order.firstName, order.lastName]
    .filter(Boolean)
    .join(" ");
  const salutationText = getSalutationText(order.salutation || "");
  const behorde = order.authorityName || order.companyName || "Zuständige Stelle";
  const aktenzeichen = order.caseReference || "wird dort geführt";
  const today = formatDate(new Date());
  const now = new Date();
  const timeStr = `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.vollmachtTitle}>V O L L M A C H T</Text>

        <View style={styles.vollmachtSection}>
          <Text>Hiermit bevollmächtige ich,</Text>
        </View>

        <View style={styles.vollmachtSection}>
          <Text style={{ fontWeight: "bold" }}>
            {salutationText} {fullName}
          </Text>
          <Text>
            geboren am {formatDate(order.birthDate)}
            {order.birthPlace ? ` in ${order.birthPlace}` : ""}
          </Text>
          <Text>{order.street}</Text>
          <Text>
            {order.postalCode} {order.city}
          </Text>
        </View>

        <View style={styles.vollmachtSection}>
          <Text>die</Text>
        </View>

        <View style={styles.vollmachtSection}>
          <Text style={{ fontWeight: "bold" }}>{KANZLEI.name}</Text>
          <Text>{KANZLEI.street}</Text>
          <Text>
            {KANZLEI.postalCode} {KANZLEI.city}
          </Text>
          <Text>vertreten durch Rechtsanwalt Dr. Nik Sarafi,</Text>
        </View>

        <View style={styles.vollmachtSection}>
          <Text>mich in der Angelegenheit</Text>
        </View>

        <View style={styles.vollmachtSection}>
          <Text style={{ fontWeight: "bold" }}>
            Akteneinsicht bei: {behorde}
          </Text>
          <Text style={{ fontWeight: "bold" }}>
            Aktenzeichen: {aktenzeichen}
          </Text>
        </View>

        <View style={styles.vollmachtSection}>
          <Text>
            zu vertreten und in meinem Namen Akteneinsicht zu beantragen und zu
            nehmen.
          </Text>
        </View>

        <View style={styles.vollmachtSection}>
          <Text>Die Vollmacht umfasst insbesondere:</Text>
          <Text style={styles.listItem}>
            • Beantragung von Akteneinsicht
          </Text>
          <Text style={styles.listItem}>
            • Entgegennahme von Akten und Kopien
          </Text>
          <Text style={styles.listItem}>
            • Entgegennahme von Mitteilungen und Bescheiden
          </Text>
          <Text style={styles.listItem}>• Abgabe von Erklärungen</Text>
        </View>

        <View style={{ marginTop: 40 }}>
          <Text>
            {order.city}, den {today}
          </Text>
        </View>

        <View style={{ marginTop: 30 }}>
          <Text style={{ fontWeight: "bold" }}>
            {order.firstName} {order.lastName}
          </Text>
          <Text style={styles.electronicNote}>
            (elektronisch erteilt über akteneinsicht.io am {today} um{" "}
            {timeStr} Uhr)
          </Text>
        </View>
      </Page>
    </Document>
  );
}

export async function generateSchriftsatz(
  order: OrderForPdf
): Promise<Buffer> {
  return (await renderToBuffer(
    <SchriftsatzDocument order={order} />
  )) as Buffer;
}

export async function generateVollmacht(order: OrderForPdf): Promise<Buffer> {
  return (await renderToBuffer(
    <VollmachtDocument order={order} />
  )) as Buffer;
}
