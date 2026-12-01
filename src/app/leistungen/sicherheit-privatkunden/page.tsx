import type { Metadata } from "next";
import { ServiceDetail, type ServiceDetailContent } from "@/components/ServiceDetail";

export const metadata: Metadata = {
  title: "Sicherheit für Privatkunden | Therwil & Basel",
  description:
    "IT-Sicherheit für Zuhause: Geräte, Backup, Phishing, Updates, WLAN/Router und Konto-Hygiene — verständlich und persönlich in Therwil, Basel und der Nordwestschweiz.",
};

const content: ServiceDetailContent = {
  eyebrow: "Leistungen · Privatkunden",
  title: "Sicherheit für Privatkunden — Schutz für Zuhause und Alltag",
  lead:
    "Geräte, Backups, Phishing, Updates, WLAN und Konten: praxisnaher Schutz für Haushalt und Privatpersonen — ohne Enterprise-Overhead, mit persönlichem Ansprechpartner.",
  intro: [
    "Zuhause gelten andere Regeln als im Unternehmen. Sie brauchen keinen SOC und keine Konzern-Checkliste — sondern verständliche Massnahmen, die Phishing, veraltete Geräte und unsichere Zugänge abfangen.",
    "IT NWS begleitet Privatkunden in Therwil, Basel und der Nordwestschweiz: Grundschutz mit Prioritäten, ehrlich erklärt, lokal betreut. Ziel ist Ruhe im Alltag — nicht Angstmache.",
  ],
  problems: [
    "Unsicherheit bei verdächtigen Mails, Links und Anrufen",
    "Geräte ohne Updates, schwache Passwörter, geteilte Konten",
    "WLAN und Router «seit Jahren nicht angefasst»",
    "Backup fehlt oder niemand weiss, ob eine Wiederherstellung klappt",
  ],
  problemsHeading: "Was Privatkunden im Alltag oft erleben",
  risks: [
    "Kontoübernahme bei E-Mail, Shopping oder Banking",
    "Datenverlust nach Defekt, Diebstahl oder Ransomware",
    "Fremde im WLAN oder schwache Router-Einstellungen",
    "Falsches Sicherheitsgefühl durch «ein Antivirus und gut»",
  ],
  solution:
    "Ein Haushaltsschutz mit klarer Reihenfolge: Geräte und Konten absichern, Backup prüfen, Phishing-Reflexe schärfen, WLAN/Router grundieren — und wissen, wen Sie bei Verdacht anrufen.",
  solutionHeading: "Was sich für Sie zu Hause ändert",
  solutionPoints: [
    "Geräte und Updates im Blick",
    "Backup, das Sie verstehen",
    "Phishing und Konto-Hygiene ohne Panik",
    "WLAN und Router mit sinnvollen Grundeinstellungen",
  ],
  benefits: [
    {
      title: "Ruhigeres Gefühl im Alltag",
      text: "Sie wissen, welche Schritte greifen — und was als Nächstes sinnvoll ist, ohne Technik-Overkill.",
    },
    {
      title: "Weniger Angriffsfläche zu Hause",
      text: "Aktuelle Geräte, starke Zugänge und ein Router, der nicht mehr auf Werkseinstellung von vor Jahren läuft.",
    },
    {
      title: "Daten, die Sie zurückholen können",
      text: "Fotos, Dokumente und Zugänge: Sicherung mit dem Ziel, im Ernstfall wiederherzustellen — nicht nur «irgendwo in der Cloud».",
    },
    {
      title: "Jemand zum Nachfragen",
      text: "Bei verdächtigen Mails oder komischen Meldungen erreichen Sie eine Person in der Region — nicht eine anonyme Hotline.",
    },
  ],
  topics: [
    {
      title: "Geräte & Updates",
      text: "PC, Notebook, Tablet und Smartphone: aktuelle Systeme, sinnvolle Grundeinstellungen und weniger «irgendwann später».",
    },
    {
      title: "Backup für zu Hause",
      text: "Was zählt wirklich — und wie Sie es so sichern, dass eine Wiederherstellung nachvollziehbar bleibt.",
    },
    {
      title: "Phishing & Konto-Hygiene",
      text: "Verdächtige Mails erkennen, Passwörter und Mehrfaktor sinnvoll nutzen, alte Zugänge aufräumen.",
    },
    {
      title: "WLAN & Router",
      text: "Basis-Check: sicheres WLAN, Firmware, Gästezugang wo sinnvoll — ohne Netzwerk-Labor.",
    },
  ],
  faq: [
    {
      q: "Ist das wie Firmen-Security?",
      a: "Nein. Fokus ist Haushalt und Privatalltag: Geräte, Backup, Phishing, Updates, WLAN und Konten — kein Enterprise-SOC.",
    },
    {
      q: "Reicht ein Antivirus?",
      a: "Als Baustein ja. Zugänge, Updates, Backup und ein sicherer Router zählen im Alltag oft mindestens genauso.",
    },
    {
      q: "Kommen Sie auch vor Ort?",
      a: "Remote, wenn es reicht — vor Ort in Therwil, Basel und der Nordwestschweiz, wenn Gerät, Router oder Erklärung das brauchen.",
    },
  ],
  ctaLabel: "Beratung anfragen",
  ctaHref: "/kontakt",
  ctaLead:
    "Ohne Verkaufsdruck — wir klären den nächsten sinnvollen Schritt für Ihre Geräte und Ihren Haushalt.",
};

export default function SicherheitPrivatkundenPage() {
  return <ServiceDetail content={content} />;
}
