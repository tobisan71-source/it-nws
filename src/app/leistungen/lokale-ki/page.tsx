import type { Metadata } from "next";
import { ServiceDetail, type ServiceDetailContent } from "@/components/ServiceDetail";

export const metadata: Metadata = {
  title: "Lokale KI einrichten & verwalten | Therwil & NWS",
  description:
    "Lokale KI auf PC oder NAS einrichten und betreuen: private Assistenten und Modelle ohne Cloud-Zwang — für Privatkunden und kleine Betriebe in Therwil und der Nordwestschweiz.",
};

const content: ServiceDetailContent = {
  eyebrow: "Leistungen · Lokale KI",
  title: "Lokale KI einrichten und verwalten — bei Ihnen, nicht nur in der Cloud",
  lead:
    "Assistenten und Modelle auf Ihrem PC oder NAS: installieren, konfigurieren, sichern, aktualisieren und betreuen — verständlich und persönlich aus der Nordwestschweiz.",
  intro: [
    "Viele wollen KI nutzen, ohne alles in fremde Clouds zu schicken. Lokale Assistenten und private Modelle laufen auf dem eigenen Gerät oder NAS — mit mehr Kontrolle über Daten und Betrieb.",
    "IT NWS hilft Privatkunden und kleinen Betrieben in Therwil, Basel und der Region: von der passenden Einrichtung über Backups und Updates bis zum Support, wenn etwas hakt. Kein Shop-Gefühl, kein Hype — praxisnahe Betreuung.",
  ],
  problems: [
    "Unklar, welche lokale KI zu PC, NAS und Alltag passt",
    "Installation und Modelle wirken technisch und zeitraubend",
    "Keine Sicherung — nach Update oder Defekt ist die Einrichtung weg",
    "Updates und Pflege bleiben liegen, bis nichts mehr zuverlässig läuft",
  ],
  problemsHeading: "Was Privatkunden und kleine Betriebe oft erleben",
  risks: [
    "Daten landen unnötig in Cloud-Diensten, obwohl lokal möglich wäre",
    "Halbfertige Setups, die niemand mehr nachvollziehen kann",
    "Ausfall ohne Backup der Konfiguration und Modelle",
    "Veraltete Software mit Sicherheitslücken oder Instabilität",
  ],
  solution:
    "Eine lokale KI-Umgebung, die zu Ihren Geräten und Ihrem Bedarf passt — eingerichtet, dokumentiert und betreut. Sie wissen, was wo läuft, wie gesichert wird und wen Sie bei Fragen erreichen.",
  solutionHeading: "Was sich für Sie ändert",
  solutionPoints: [
    "Passende Lösung für PC, Notebook oder NAS",
    "Einrichtung und sinnvolle Grundeinstellungen",
    "Backup von Konfiguration und wichtigen Daten",
    "Updates und Support aus einer Hand",
  ],
  benefits: [
    {
      title: "Mehr Kontrolle über Ihre Daten",
      text: "Wo sinnvoll lokal: Assistenten und Modelle auf Ihrem Gerät oder NAS — Cloud nur, wenn Sie das bewusst wollen.",
    },
    {
      title: "Einrichtung statt Bastelnacht",
      text: "Installation, Modelle und Zugänge werden nachvollziehbar aufgesetzt — Sie müssen kein Systemadministrator sein.",
    },
    {
      title: "Sicherung und Updates mitdenken",
      text: "Damit ein Update oder Hardware-Defekt nicht die ganze lokale KI-Arbeit zunichte macht.",
    },
    {
      title: "Persönlicher Ansprechpartner",
      text: "Fragen, Störungen, Erweiterungen: jemand aus der Region, der Ihre Umgebung kennt.",
    },
  ],
  topics: [
    {
      title: "Auf dem PC oder Notebook",
      text: "Lokale Assistenten und Modelle auf dem Gerät, das Sie ohnehin nutzen — eingerichtet für Alltag und Datenschutz, ohne unnötige Komplexität.",
    },
    {
      title: "Auf dem NAS",
      text: "Wenn Sie bereits ein NAS haben (oder eines planen): private Modelle und Dienste dort betreiben, wo Ihre Daten schon liegen.",
    },
    {
      title: "Konfiguration mit Mass",
      text: "Nicht jedes Feature braucht jede Person. Wir priorisieren, was Sie wirklich brauchen — und erklären, was offen bleibt.",
    },
    {
      title: "Backup, Updates, Support",
      text: "Wie bei anderer IT: sichern, aktuell halten, bei Problemen erreichbar sein — damit lokale KI alltagstauglich bleibt.",
    },
  ],
  faq: [
    {
      q: "Muss ich die Cloud komplett meiden?",
      a: "Nein. Oft reicht eine klare Trennung: was lokal bleibt, was bewusst online genutzt wird. Wir richten ein, was zu Ihrem Bedarf passt.",
    },
    {
      q: "Reicht mein PC oder brauche ich ein NAS?",
      a: "Das hängt von Leistung, Speicher und Nutzung ab. Im Gespräch klären wir, was sinnvoll ist — ohne unnötigen Hardware-Kauf.",
    },
    {
      q: "Betreuen Sie die Umgebung auch danach?",
      a: "Ja. Einrichtung ist der Start: Updates, Backup-Check und Support, wenn etwas nicht mehr wie gewohnt läuft.",
    },
  ],
  ctaLabel: "Beratung anfragen",
  ctaHref: "/kontakt",
  ctaLead:
    "Ohne Verkaufsdruck — wir klären, ob und wie lokale KI zu Ihren Geräten und Ihrem Alltag passt.",
};

export default function LokaleKiPage() {
  return <ServiceDetail content={content} />;
}
