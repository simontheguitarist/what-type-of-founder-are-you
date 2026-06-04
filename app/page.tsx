"use client";

import confetti from "canvas-confetti";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  Check,
  Code2,
  Copy,
  DollarSign,
  Flame,
  Layers,
  Lightbulb,
  Megaphone,
  RefreshCw,
  Rocket,
  Share2,
  Sparkles,
  Trophy,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { type CSSProperties, useEffect, useMemo, useState } from "react";

type ArchetypeKey =
  | "mvpAvoider"
  | "pitchdeckShaman"
  | "linkedinGeneral"
  | "excelVisionary"
  | "chaosBuilder"
  | "customerWhisperer"
  | "featureGoblin"
  | "quietOperator";

type AnswerKey = "A" | "B" | "C" | "D" | "E" | "F";

type ScoreWeight = {
  type: ArchetypeKey;
  points?: number;
};

type QuizOption = {
  id: AnswerKey;
  label: string;
  weights: ScoreWeight[];
};

type Question = {
  id: string;
  prompt: string;
  options: QuizOption[];
};

type Stat =
  | {
      label: string;
      value: number;
      suffix?: string;
    }
  | {
      label: string;
      value: string;
    };

type Archetype = {
  name: string;
  badge: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
  typicalSentence: string;
  dangerousState: string;
  shouldDo: string;
  memeScore: string;
  stats: Stat[];
  theme: {
    from: string;
    to: string;
    glow: string;
  };
};

type Selection = {
  questionId: string;
  answerId: AnswerKey;
  weights: ScoreWeight[];
};

const archetypeOrder: ArchetypeKey[] = [
  "mvpAvoider",
  "pitchdeckShaman",
  "linkedinGeneral",
  "excelVisionary",
  "chaosBuilder",
  "customerWhisperer",
  "featureGoblin",
  "quietOperator",
];

const archetypeIcons: Record<ArchetypeKey, LucideIcon> = {
  mvpAvoider: Code2,
  pitchdeckShaman: Sparkles,
  linkedinGeneral: Megaphone,
  excelVisionary: BarChart3,
  chaosBuilder: Flame,
  customerWhisperer: Users,
  featureGoblin: Lightbulb,
  quietOperator: Rocket,
};

const archetypes: Record<ArchetypeKey, Archetype> = {
  mvpAvoider: {
    name: "Der MVP-Vermeider",
    badge: "ARCHITECTURE BEFORE REVENUE",
    description:
      "Du baust seit vier Monaten noch kurz das Fundament. Es ist stabil, elegant und bisher komplett unberuehrt vom Markt.",
    strengths: [
      "Kann komplexe Systeme bauen",
      "Findet Edge Cases, bevor es User gibt",
    ],
    weaknesses: [
      "Niemand hat gefragt",
      "Das Auth-System hat inzwischen eigene Milestones",
    ],
    typicalSentence:
      "Wenn die Architektur stimmt, shippt sich das Produkt fast von selbst.",
    dangerousState: "Frisch installiertes UI-Library-Setup.",
    shouldDo:
      "Eine peinlich kleine Version live stellen und drei echte Menschen beobachten.",
    memeScore: "97% Architektur, 3% Umsatz",
    stats: [
      { label: "Shipping Probability", value: 21, suffix: "%" },
      { label: "Bullshit Density", value: 44, suffix: "%" },
      { label: "Market Contact", value: 12, suffix: "%" },
      { label: "Overengineering Risk", value: 97, suffix: "%" },
      { label: "LinkedIn Cringe Level", value: 31, suffix: "%" },
      {
        label: "Survival Chance",
        value: "Only if someone deletes your Supabase project",
      },
    ],
    theme: {
      from: "#38d9ff",
      to: "#ff5c8a",
      glow: "rgba(56, 217, 255, 0.28)",
    },
  },
  pitchdeckShaman: {
    name: "Der Pitchdeck-Schamane",
    badge: "PRE-TRACTION, POST-VISION",
    description:
      "Du hast noch keine User, aber eine Bewegung, eine Kategorie und ein Slide mit TAM/SAM/SOM, das leicht nach Magie riecht.",
    strengths: [
      "Kann Menschen begeistern",
      "Macht aus einem leeren Repo eine grosse Geschichte",
    ],
    weaknesses: [
      "Das Produkt existiert nur als Figma-Frame",
      "Slide 47 beantwortet keine Support-Mails",
    ],
    typicalSentence: "Wir sind nicht ein Tool, wir sind eine Bewegung.",
    dangerousState: "Ein frisches Pitchdeck-Template mit 16:9 Hoffnung.",
    shouldDo: "Eine zahlende Person finden, bevor die naechste Vision entsteht.",
    memeScore: "12 Slides pro User",
    stats: [
      { label: "Shipping Probability", value: 28, suffix: "%" },
      { label: "Bullshit Density", value: 91, suffix: "%" },
      { label: "Market Contact", value: 24, suffix: "%" },
      { label: "Overengineering Risk", value: 38, suffix: "%" },
      { label: "LinkedIn Cringe Level", value: 67, suffix: "%" },
      { label: "Survival Chance", value: "Depends on how good the demo fake is" },
    ],
    theme: {
      from: "#ffcc5c",
      to: "#a855f7",
      glow: "rgba(255, 204, 92, 0.24)",
    },
  },
  linkedinGeneral: {
    name: "Der LinkedIn-General",
    badge: "BUILDING IN PUBLICLY PUBLIC",
    description:
      "Du verwandelst jeden Spaziergang in eine Leadership-Lektion. Niemand weiss genau, was du baust, aber alle kennen deine Learnings.",
    strengths: ["Sichtbarkeit", "Kann aus einem Kaffee drei Content-Serien machen"],
    weaknesses: [
      "Niemand weiss genau, was gebaut wird",
      "Der CTA fuehrt manchmal in die eigene Gedankenwelt",
    ],
    typicalSentence: "Today I learned that silence is also a strategy.",
    dangerousState: "Ein Cappuccino und 12 Minuten Zeit fuer einen Gedanken.",
    shouldDo: "Einen Post in ein klares Angebot mit echtem Link verwandeln.",
    memeScore: "10k Impressions, 0 Checkout Events",
    stats: [
      { label: "Shipping Probability", value: 34, suffix: "%" },
      { label: "Bullshit Density", value: 78, suffix: "%" },
      { label: "Market Contact", value: 41, suffix: "%" },
      { label: "Overengineering Risk", value: 29, suffix: "%" },
      { label: "LinkedIn Cringe Level", value: 96, suffix: "%" },
      { label: "Survival Chance", value: "High if comments become customers" },
    ],
    theme: {
      from: "#2dd4bf",
      to: "#60a5fa",
      glow: "rgba(45, 212, 191, 0.28)",
    },
  },
  excelVisionary: {
    name: "Der Excel-Visionaer",
    badge: "FORECAST FIRST, REALITY LATER",
    description:
      "Alles beginnt mit einem Forecast. Auch das Fruehstueck. Deine Zellen sind sauberer als dein Vertriebskanal.",
    strengths: [
      "Denkt wirtschaftlich",
      "Sieht Unit Economics, wo andere nur Panik sehen",
    ],
    weaknesses: [
      "Annahmen aus purer Hoffnung",
      "Der konservative Case ist schon sehr mutig",
    ],
    typicalSentence: "Konservativ gerechnet sind das 12 Millionen ARR.",
    dangerousState: "Ein leeres Sheet mit gruenem Growth-Szenario.",
    shouldDo: "Die wichtigste Annahme rausziehen und diese Woche testen.",
    memeScore: "42 Tabs, 0 Invoices",
    stats: [
      { label: "Shipping Probability", value: 39, suffix: "%" },
      { label: "Bullshit Density", value: 63, suffix: "%" },
      { label: "Market Contact", value: 36, suffix: "%" },
      { label: "Overengineering Risk", value: 53, suffix: "%" },
      { label: "LinkedIn Cringe Level", value: 48, suffix: "%" },
      { label: "Survival Chance", value: "Solid after the first invoice ruins the model" },
    ],
    theme: {
      from: "#84cc16",
      to: "#f97316",
      glow: "rgba(132, 204, 22, 0.24)",
    },
  },
  chaosBuilder: {
    name: "Der Chaos-Builder",
    badge: "LOCALHOST LEGEND",
    description:
      "Du baust in einer Nacht mehr als andere in zwei Wochen. Am Morgen danach ist das Produkt live und dein Gehirn offline.",
    strengths: ["Geschwindigkeit", "Hat keine Angst vor leeren Repos"],
    weaknesses: [
      "Technische Schulden haben schon eine eigene GmbH gegruendet",
      "README ist ein emotionaler Zustand",
    ],
    typicalSentence: "Es laeuft lokal, das reicht erstmal.",
    dangerousState: "Sonntag 23:41, Kaffee, neues Repo.",
    shouldDo: "Deployen, dokumentieren, schlafen. In genau dieser Reihenfolge.",
    memeScore: "1 Night Build, 14 Future Incidents",
    stats: [
      { label: "Shipping Probability", value: 82, suffix: "%" },
      { label: "Bullshit Density", value: 27, suffix: "%" },
      { label: "Market Contact", value: 32, suffix: "%" },
      { label: "Overengineering Risk", value: 58, suffix: "%" },
      { label: "LinkedIn Cringe Level", value: 22, suffix: "%" },
      { label: "Survival Chance", value: "Great until the second customer signs up" },
    ],
    theme: {
      from: "#fb7185",
      to: "#facc15",
      glow: "rgba(251, 113, 133, 0.28)",
    },
  },
  customerWhisperer: {
    name: "Der Customer-Whisperer",
    badge: "DISCOVERY MODE ENABLED",
    description:
      "Du redest mit echten Menschen, bevor du baust. Selten, verdaechtig nuetzlich und fuer Pitchdeck-Magie schwer zu kontrollieren.",
    strengths: [
      "Baut naeher am Markt",
      "Hoert den Unterschied zwischen Interesse und Kaufabsicht",
    ],
    weaknesses: [
      "Kommt manchmal nie aus Discovery raus",
      "Kann aus einem Call acht neue Unsicherheiten gewinnen",
    ],
    typicalSentence: "Was war das letzte Mal, als dieses Problem passiert ist?",
    dangerousState: "Noch ein Interview, nur um ganz sicher zu sein.",
    shouldDo:
      "Aus den besten Learnings ein Angebot machen und Geld als Antwort verlangen.",
    memeScore: "37 Insights, 1 Landingpage Draft",
    stats: [
      { label: "Shipping Probability", value: 64, suffix: "%" },
      { label: "Bullshit Density", value: 18, suffix: "%" },
      { label: "Market Contact", value: 94, suffix: "%" },
      { label: "Overengineering Risk", value: 24, suffix: "%" },
      { label: "LinkedIn Cringe Level", value: 21, suffix: "%" },
      { label: "Survival Chance", value: "High if discovery turns into invoices" },
    ],
    theme: {
      from: "#22c55e",
      to: "#38bdf8",
      glow: "rgba(34, 197, 94, 0.26)",
    },
  },
  featureGoblin: {
    name: "Der Feature-Goblin",
    badge: "JUST ONE MORE THING",
    description:
      "Jede Idee braucht noch nur ein kleines Feature. Nach acht Minuten ist aus dem MVP eine Plattform mit Rollenmodell geworden.",
    strengths: [
      "Sieht Moeglichkeiten",
      "Kann Roadmaps aus dem Nichts materialisieren",
    ],
    weaknesses: [
      "Scope explodiert nach 8 Minuten",
      "Fertig ist immer ein moving target",
    ],
    typicalSentence: "Das koennten wir spaeter auch noch als Plattform machen.",
    dangerousState: "Ein Whiteboard und der Satz: spaeter skalieren wir das.",
    shouldDo: "Die naechste Idee parken und eine Sache fertig machen.",
    memeScore: "1 MVP, 46 Tabs Open",
    stats: [
      { label: "Shipping Probability", value: 33, suffix: "%" },
      { label: "Bullshit Density", value: 55, suffix: "%" },
      { label: "Market Contact", value: 26, suffix: "%" },
      { label: "Overengineering Risk", value: 88, suffix: "%" },
      { label: "LinkedIn Cringe Level", value: 39, suffix: "%" },
      { label: "Survival Chance", value: "Only with a ruthless delete button" },
    ],
    theme: {
      from: "#c084fc",
      to: "#34d399",
      glow: "rgba(192, 132, 252, 0.25)",
    },
  },
  quietOperator: {
    name: "Der Quiet Operator",
    badge: "LOW NOISE, HIGH OUTPUT",
    description:
      "Du sprichst wenig, baust sauber, fragst User, shippst und verbesserst. Das wirkt fast unfair gegenueber allen anderen.",
    strengths: [
      "Wahrscheinlich der gefaehrlichste Typ",
      "Kann Fokus halten, obwohl Slack existiert",
    ],
    weaknesses: [
      "Marketing fuehlt sich wie Selbstverrat an",
      "Zu still, wenn der Markt ein Signal braucht",
    ],
    typicalSentence: "Lass uns das klein testen.",
    dangerousState: "Zu lange unsichtbar bleiben, waehrend andere die Kategorie besetzen.",
    shouldDo: "Den naechsten kleinen Sieg oeffentlich machen, ohne Theater.",
    memeScore: "0 Drama, 3 Deploys",
    stats: [
      { label: "Shipping Probability", value: 89, suffix: "%" },
      { label: "Bullshit Density", value: 9, suffix: "%" },
      { label: "Market Contact", value: 78, suffix: "%" },
      { label: "Overengineering Risk", value: 18, suffix: "%" },
      { label: "LinkedIn Cringe Level", value: 7, suffix: "%" },
      { label: "Survival Chance", value: "Annoyingly good" },
    ],
    theme: {
      from: "#f8fafc",
      to: "#22d3ee",
      glow: "rgba(248, 250, 252, 0.18)",
    },
  },
};

const w = (type: ArchetypeKey, points = 1): ScoreWeight => ({ type, points });

const questions: Question[] = [
  {
    id: "q1",
    prompt: "Du hast eine neue App-Idee. Was machst du zuerst?",
    options: [
      { id: "A", label: "Domain kaufen", weights: [w("pitchdeckShaman")] },
      { id: "B", label: "Datenbank-Schema designen", weights: [w("mvpAvoider", 2)] },
      {
        id: "C",
        label: "Drei Leute fragen, ob sie das Problem wirklich haben",
        weights: [w("customerWhisperer", 2), w("quietOperator")],
      },
      { id: "D", label: "Pitchdeck oeffnen", weights: [w("pitchdeckShaman", 2)] },
      {
        id: "E",
        label: "Einen LinkedIn-Post ueber die Vision schreiben",
        weights: [w("linkedinGeneral", 2)],
      },
      { id: "F", label: "Direkt 6 Stunden coden", weights: [w("chaosBuilder", 2)] },
    ],
  },
  {
    id: "q2",
    prompt: "Dein MVP ist fast fertig. Was fehlt noch?",
    options: [
      {
        id: "A",
        label: "Auth, Billing, Rollen, Adminpanel, Dark Mode",
        weights: [w("mvpAvoider", 2), w("featureGoblin")],
      },
      { id: "B", label: "Ein besserer Name", weights: [w("pitchdeckShaman")] },
      { id: "C", label: "Eigentlich echte Nutzer", weights: [w("customerWhisperer")] },
      {
        id: "D",
        label: "Eine AI-powered Landingpage",
        weights: [w("linkedinGeneral"), w("pitchdeckShaman")],
      },
      { id: "E", label: "Nur noch ein Feature", weights: [w("featureGoblin", 2)] },
      {
        id: "F",
        label: "Nichts. Ich schiebe es raus, auch wenn es haesslich ist.",
        weights: [w("quietOperator", 2), w("chaosBuilder")],
      },
    ],
  },
  {
    id: "q3",
    prompt: 'Ein Nutzer sagt: "Ich wuerde das vielleicht nutzen." Was hoerst du?',
    options: [
      {
        id: "A",
        label: "Wir haben Product-Market-Fit.",
        weights: [w("pitchdeckShaman"), w("linkedinGeneral")],
      },
      {
        id: "B",
        label: "Vielleicht heisst nein, aber hoeflich.",
        weights: [w("quietOperator", 2)],
      },
      {
        id: "C",
        label: "Ich brauche ein Pricing-Experiment.",
        weights: [w("excelVisionary", 2)],
      },
      { id: "D", label: "Das muss ins Pitchdeck.", weights: [w("pitchdeckShaman", 2)] },
      { id: "E", label: "Wir sollten noch ein Dashboard bauen.", weights: [w("featureGoblin", 2)] },
      {
        id: "F",
        label: "Wann genau hattest du dieses Problem zuletzt?",
        weights: [w("customerWhisperer", 2)],
      },
    ],
  },
  {
    id: "q4",
    prompt: "Dein Code funktioniert lokal. Was ist dein naechster Schritt?",
    options: [
      {
        id: "A",
        label: "Refactoring, weil die Architektur mich beleidigt",
        weights: [w("mvpAvoider", 2)],
      },
      { id: "B", label: "Deployen und hoffen", weights: [w("chaosBuilder", 2)] },
      { id: "C", label: "README schreiben, weil ich ein Profi bin", weights: [w("quietOperator")] },
      {
        id: "D",
        label: "Demo aufnehmen",
        weights: [w("linkedinGeneral"), w("pitchdeckShaman")],
      },
      { id: "E", label: "Neue Feature-Idee anfangen", weights: [w("featureGoblin", 2)] },
      { id: "F", label: "Erstmal nichts, ich habe Angst vor Production", weights: [w("mvpAvoider")] },
    ],
  },
  {
    id: "q5",
    prompt: "Was ist dein schlimmster Founder-Fehler?",
    options: [
      { id: "A", label: "Overengineering", weights: [w("mvpAvoider", 2)] },
      {
        id: "B",
        label: "Zu viel reden, zu wenig bauen",
        weights: [w("linkedinGeneral"), w("pitchdeckShaman")],
      },
      { id: "C", label: "Zu schnell bauen, zu wenig validieren", weights: [w("chaosBuilder", 2)] },
      { id: "D", label: "Zu viele Ideen gleichzeitig", weights: [w("featureGoblin", 2)] },
      { id: "E", label: "Zu viel planen", weights: [w("excelVisionary", 2)] },
      { id: "F", label: "Zu wenig sichtbar sein", weights: [w("quietOperator", 2)] },
    ],
  },
  {
    id: "q6",
    prompt: "Was steht wahrscheinlich in deinem Notion?",
    options: [
      {
        id: "A",
        label: "MVP v0.1 Final FINAL Real Final",
        weights: [w("mvpAvoider", 2)],
      },
      { id: "B", label: "18 Startup-Ideen", weights: [w("featureGoblin", 2)] },
      {
        id: "C",
        label: "Ein GTM-Plan ohne Produkt",
        weights: [w("pitchdeckShaman"), w("linkedinGeneral")],
      },
      { id: "D", label: "Interview-Notizen", weights: [w("customerWhisperer", 2)] },
      { id: "E", label: "Eine Roadmap bis 2029", weights: [w("excelVisionary", 2)] },
      {
        id: "F",
        label: "Nichts, alles ist in meinem Kopf und das ist ein Problem",
        weights: [w("chaosBuilder", 2)],
      },
    ],
  },
  {
    id: "q7",
    prompt: "Wie erklaerst du deine Idee Freunden?",
    options: [
      { id: "A", label: "Stell dir Notion vor, aber fuer...", weights: [w("pitchdeckShaman")] },
      {
        id: "B",
        label: "Es ist schwer zu erklaeren, aber riesig.",
        weights: [w("pitchdeckShaman"), w("excelVisionary")],
      },
      {
        id: "C",
        label: "Es loest ein sehr spezifisches Problem.",
        weights: [w("customerWhisperer"), w("quietOperator")],
      },
      {
        id: "D",
        label: "Also langfristig ist es eine Plattform.",
        weights: [w("featureGoblin", 2)],
      },
      {
        id: "E",
        label: "Es ist basically AI fuer...",
        weights: [w("linkedinGeneral"), w("pitchdeckShaman")],
      },
      {
        id: "F",
        label: "Warte, ich zeige dir kurz die Demo.",
        weights: [w("chaosBuilder"), w("quietOperator")],
      },
    ],
  },
  {
    id: "q8",
    prompt: "Investoren fragen nach Traktion. Du sagst:",
    options: [
      {
        id: "A",
        label: "Wir sind pre-traction, aber post-insight.",
        weights: [w("linkedinGeneral"), w("pitchdeckShaman")],
      },
      { id: "B", label: "Wir haben 3 Gespraeche gefuehrt.", weights: [w("customerWhisperer", 2)] },
      {
        id: "C",
        label: "Noch keine, aber der Markt ist riesig.",
        weights: [w("excelVisionary"), w("pitchdeckShaman")],
      },
      { id: "D", label: "Unser Waitlist-Button ist vorbereitet.", weights: [w("mvpAvoider", 2)] },
      {
        id: "E",
        label: "Wir fokussieren aktuell auf Produktqualitaet.",
        weights: [w("mvpAvoider"), w("quietOperator")],
      },
      { id: "F", label: "Meine Mutter findet es gut.", weights: [w("chaosBuilder")] },
    ],
  },
];

function calculateResult(selections: Selection[]) {
  const scores = Object.fromEntries(archetypeOrder.map((key) => [key, 0])) as Record<
    ArchetypeKey,
    number
  >;

  for (const selection of selections) {
    for (const weight of selection.weights) {
      scores[weight.type] += weight.points ?? 1;
    }
  }

  const ranked = archetypeOrder
    .map((key) => ({ key, score: scores[key] }))
    .sort((a, b) => b.score - a.score || archetypeOrder.indexOf(a.key) - archetypeOrder.indexOf(b.key));

  const topScore = ranked[0]?.score ?? 0;
  const winners = ranked.filter((entry) => entry.score === topScore);
  const primary = winners[0]?.key ?? "quietOperator";
  const secondary =
    winners.length > 1
      ? winners[1].key
      : ranked.find((entry) => entry.key !== primary && entry.score > 0)?.key ?? "quietOperator";

  return {
    primary,
    secondary,
    isHybrid: winners.length > 1,
    scores,
    topScore,
    ranked,
  };
}

function makeShareText(result: ReturnType<typeof calculateResult>) {
  const primary = archetypes[result.primary];
  const secondary = archetypes[result.secondary];

  if (result.isHybrid) {
    return `Ich bin ein Hybrid-Founder: ${primary.name} x ${secondary.name}. Meme Score: ${primary.memeScore}. Gefaehrliche Nebenwirkung: ${secondary.name}.`;
  }

  return `Ich bin ${primary.name} mit Nebenwirkung ${secondary.name}. Meme Score: ${primary.memeScore}. Typischer Satz: "${primary.typicalSentence}"`;
}

export default function Home() {
  const [started, setStarted] = useState(false);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [selections, setSelections] = useState<Selection[]>([]);
  const [copied, setCopied] = useState(false);
  const isComplete = selections.length === questions.length;
  const result = useMemo(() => calculateResult(selections), [selections]);
  const primary = archetypes[result.primary];
  const secondary = archetypes[result.secondary];
  const Icon = archetypeIcons[result.primary];
  const shareText = useMemo(() => makeShareText(result), [result]);
  const currentQuestion = questions[questionIndex];
  const progress = started ? ((questionIndex + (isComplete ? 1 : 0)) / questions.length) * 100 : 0;
  const accentStyle = {
    "--stat-from": primary.theme.from,
    "--stat-to": primary.theme.to,
  } as CSSProperties;

  useEffect(() => {
    if (!isComplete) {
      return;
    }

    const timer = window.setTimeout(() => {
      void confetti({
        particleCount: 140,
        spread: 78,
        startVelocity: 42,
        origin: { y: 0.68 },
        colors: [primary.theme.from, primary.theme.to, "#f8f4eb", "#111111"],
      });
      void confetti({
        particleCount: 52,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.78 },
        colors: [primary.theme.from, "#ffffff"],
      });
      void confetti({
        particleCount: 52,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.78 },
        colors: [primary.theme.to, "#ffffff"],
      });
    }, 240);

    return () => window.clearTimeout(timer);
  }, [isComplete, primary.theme.from, primary.theme.to]);

  function startQuiz() {
    setStarted(true);
    setQuestionIndex(0);
    setSelections([]);
    setCopied(false);
  }

  function restart() {
    setStarted(false);
    setQuestionIndex(0);
    setSelections([]);
    setCopied(false);
  }

  function chooseAnswer(option: QuizOption) {
    const nextSelection: Selection = {
      questionId: currentQuestion.id,
      answerId: option.id,
      weights: option.weights,
    };
    const nextSelections = [...selections, nextSelection];

    setSelections(nextSelections);
    setCopied(false);

    if (questionIndex < questions.length - 1) {
      window.setTimeout(() => setQuestionIndex((index) => index + 1), 120);
    }
  }

  async function copyResult() {
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden px-4 py-5 text-[#f8f4eb] sm:px-6 lg:px-8">
      <div className="noise-layer" />
      <div
        className="pointer-events-none fixed inset-0 opacity-90"
        style={{
          background: `radial-gradient(circle at 50% 14%, ${primary.theme.glow}, transparent 24rem)`,
        }}
      />

      <div className="relative mx-auto flex min-h-[calc(100vh-2.5rem)] w-full max-w-6xl flex-col">
        <header className="flex items-center justify-between gap-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-[#f8f4eb] text-[#111111] shadow-founder-soft">
              <Sparkles size={20} aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white/88">Founder Quiz</p>
              <p className="text-xs text-white/46">Hot takes meet cold metrics</p>
            </div>
          </div>
          {started && !isComplete ? (
            <div className="hidden items-center gap-3 rounded-full border border-white/12 bg-white/7 px-4 py-2 text-sm text-white/68 sm:flex">
              <Trophy size={16} aria-hidden="true" />
              {questionIndex + 1}/{questions.length}
            </div>
          ) : null}
        </header>

        <AnimatePresence mode="wait">
          {!started ? (
            <motion.section
              key="landing"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -18 }}
              transition={{ duration: 0.35 }}
              className="grid flex-1 items-center gap-10 py-8 lg:grid-cols-[1.05fr_0.95fr]"
            >
              <div className="max-w-3xl">
                <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/14 bg-white/8 px-4 py-2 text-sm font-semibold text-white/78">
                  <Zap size={16} aria-hidden="true" />
                  Pre-seed Therapie mit Konfetti.
                </div>
                <h1 className="max-w-4xl text-5xl font-black leading-[1.02] text-white sm:text-6xl md:text-7xl">
                  What Kind of Founder Are You?
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-white/68 sm:text-xl">
                  Finde heraus, ob du wirklich ein Builder bist oder nur sehr gute
                  Notion-Ordner mit Venture-Vibes besitzt.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <button
                    data-testid="start-button"
                    onClick={startQuiz}
                    className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-lg bg-[#f8f4eb] px-6 py-4 text-base font-black text-[#111111] shadow-founder-soft transition hover:-translate-y-0.5 hover:bg-white focus:outline-none focus:ring-2 focus:ring-white/70"
                  >
                    Find out why you are the problem
                    <ArrowRight
                      size={20}
                      aria-hidden="true"
                      className="transition group-hover:translate-x-1"
                    />
                  </button>
                  <div className="inline-flex min-h-14 items-center justify-center gap-3 rounded-lg border border-white/13 bg-white/7 px-5 py-4 text-sm font-semibold text-white/70">
                    <Layers size={18} aria-hidden="true" />
                    Ship first, cope later.
                  </div>
                </div>
              </div>

              <div className="relative min-h-[440px]">
                <div className="absolute left-2 top-4 w-[78%] max-w-sm animate-badge-float rounded-lg border border-[#38d9ff]/40 bg-[#10141a]/88 p-5 shadow-founder">
                  <p className="text-xs font-black uppercase text-[#38d9ff]">MVP Status</p>
                  <p className="mt-3 text-3xl font-black text-white">fast fertig</p>
                  <p className="mt-2 text-sm leading-6 text-white/58">Fehlt nur noch Auth, Billing, Rollen und ein spiritueller Rename.</p>
                </div>
                <div className="absolute right-0 top-36 w-[76%] max-w-sm animate-badge-float rounded-lg border border-[#ffcc5c]/40 bg-[#1d1510]/90 p-5 shadow-founder [animation-delay:1.2s]">
                  <p className="text-xs font-black uppercase text-[#ffcc5c]">Investor Update</p>
                  <p className="mt-3 text-3xl font-black text-white">post-insight</p>
                  <p className="mt-2 text-sm leading-6 text-white/58">Pre-revenue, pre-product, aber die Kategorie ist emotional vorbereitet.</p>
                </div>
                <div className="absolute bottom-8 left-8 w-[78%] max-w-sm animate-badge-float rounded-lg border border-[#34d399]/40 bg-[#0f1c17]/90 p-5 shadow-founder [animation-delay:2.1s]">
                  <p className="text-xs font-black uppercase text-[#34d399]">Market Contact</p>
                  <p className="mt-3 text-3xl font-black text-white">maybe</p>
                  <p className="mt-2 text-sm leading-6 text-white/58">Drei Calls, vier Annahmen weniger, eine Landingpage mehr als gestern.</p>
                </div>
              </div>
            </motion.section>
          ) : isComplete ? (
            <motion.section
              key="result"
              initial={{ opacity: 0, y: 20, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.38 }}
              className="grid flex-1 gap-6 py-6 lg:grid-cols-[0.95fr_1.05fr]"
              style={accentStyle}
            >
              <div className="flex flex-col justify-center">
                <div className="mb-4 inline-flex w-fit items-center gap-2 rounded-full border border-white/13 bg-white/8 px-4 py-2 text-sm font-black text-white/76">
                  <Icon size={16} aria-hidden="true" />
                  {primary.badge}
                </div>
                <h2
                  data-testid="result-title"
                  className="text-4xl font-black leading-[1.04] text-white sm:text-5xl md:text-6xl"
                >
                  {result.isHybrid
                    ? `Hybrid-Founder: ${primary.name} x ${secondary.name}`
                    : primary.name}
                </h2>
                <p className="mt-5 text-lg leading-8 text-white/70">
                  {result.isHybrid
                    ? `Du bist eine volatile Mischung aus ${primary.name} und ${secondary.name}. Der Markt hat Fragen. Dein Notion auch.`
                    : primary.description}
                </p>

                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  <InfoPanel title="Staerken" items={primary.strengths} icon={Trophy} />
                  <InfoPanel title="Schwaechen" items={primary.weaknesses} icon={Zap} />
                </div>
              </div>

              <div className="grid gap-4">
                <section className="founder-card rounded-lg p-5 shadow-founder">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-white text-[#111111]">
                      <Share2 size={22} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="text-sm font-black uppercase text-white/52">Typischer Satz</p>
                      <p className="mt-2 text-xl font-black leading-7 text-white">
                        "{primary.typicalSentence}"
                      </p>
                    </div>
                  </div>
                </section>

                <section className="grid gap-4 sm:grid-cols-2">
                  <ResultFact
                    label="Gefaehrlichster Zustand"
                    value={primary.dangerousState}
                    icon={Flame}
                  />
                  <ResultFact
                    label="Was du eigentlich tun solltest"
                    value={primary.shouldDo}
                    icon={Rocket}
                  />
                </section>

                <section className="founder-card rounded-lg p-5 shadow-founder">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                      <p className="text-sm font-black uppercase text-white/52">Meme Score</p>
                      <p className="mt-2 text-2xl font-black text-white">{primary.memeScore}</p>
                    </div>
                    <div className="rounded-lg border border-white/10 bg-white/7 px-4 py-3 text-sm font-bold text-white/70">
                      Nebenwirkung: {secondary.name}
                    </div>
                  </div>
                </section>

                <section className="founder-card rounded-lg p-5 shadow-founder">
                  <div className="mb-4 flex items-center gap-2">
                    <DollarSign size={18} aria-hidden="true" className="text-white/62" />
                    <p className="text-sm font-black uppercase text-white/52">Founder Stats</p>
                  </div>
                  <div className="space-y-4">
                    {primary.stats.map((stat) => (
                      <StatRow key={stat.label} stat={stat} />
                    ))}
                  </div>
                </section>

                <section className="founder-card rounded-lg p-5 shadow-founder">
                  <p className="text-sm font-black uppercase text-white/52">Shareable Text</p>
                  <p className="mt-3 rounded-lg border border-white/10 bg-black/22 p-4 text-sm leading-6 text-white/72">
                    {shareText}
                  </p>
                  <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                    <button
                      data-testid="copy-button"
                      onClick={copyResult}
                      className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-black text-[#111111] transition hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-white/70"
                    >
                      {copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
                      {copied ? "Copied" : "Copy result"}
                    </button>
                    <button
                      data-testid="restart-button"
                      onClick={restart}
                      className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-lg border border-white/14 bg-white/8 px-5 py-3 text-sm font-black text-white transition hover:-translate-y-0.5 hover:bg-white/12 focus:outline-none focus:ring-2 focus:ring-white/50"
                    >
                      <RefreshCw size={18} aria-hidden="true" />
                      Try again
                    </button>
                  </div>
                </section>
              </div>
            </motion.section>
          ) : (
            <motion.section
              key={currentQuestion.id}
              initial={{ opacity: 0, x: 28 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -28 }}
              transition={{ duration: 0.28 }}
              className="flex flex-1 flex-col justify-center py-6"
            >
              <div className="mb-8">
                <div className="mb-4 flex items-center justify-between gap-4 text-sm font-bold text-white/58">
                  <span>Frage {questionIndex + 1}/{questions.length}</span>
                  <span>{Math.round(((questionIndex + 1) / questions.length) * 100)}%</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="progress-fill h-full rounded-full bg-gradient-to-r from-[#24f5c7] via-[#ffcc5c] to-[#ff5c8a] transition-all duration-500"
                    style={{ width: `${Math.max(progress, 12)}%` }}
                  />
                </div>
              </div>

              <div className="mx-auto w-full max-w-5xl">
                <h2 className="max-w-4xl text-3xl font-black leading-[1.08] text-white sm:text-4xl md:text-5xl">
                  {currentQuestion.prompt}
                </h2>
                <div className="mt-8 grid gap-3 md:grid-cols-2">
                  {currentQuestion.options.map((option) => (
                    <button
                      key={option.id}
                      data-testid={`answer-${option.id}`}
                      onClick={() => chooseAnswer(option)}
                    className="founder-card group min-h-[108px] rounded-lg p-5 text-left shadow-founder-soft transition hover:-translate-y-1 hover:border-white/28 focus:outline-none focus:ring-2 focus:ring-white/60"
                    >
                      <span className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white text-sm font-black text-[#111111]">
                        {option.id}
                      </span>
                      <span className="block text-lg font-black leading-7 text-white sm:text-xl">
                        {option.label}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}

function InfoPanel({
  title,
  items,
  icon: Icon,
}: {
  title: string;
  items: string[];
  icon: LucideIcon;
}) {
  return (
    <section className="founder-card rounded-lg p-5 shadow-founder-soft">
      <div className="mb-4 flex items-center gap-2">
        <Icon size={18} aria-hidden="true" className="text-white/62" />
        <p className="text-sm font-black uppercase text-white/52">{title}</p>
      </div>
      <ul className="space-y-2 text-sm leading-6 text-white/72">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </section>
  );
}

function ResultFact({
  label,
  value,
  icon: Icon,
}: {
  label: string;
  value: string;
  icon: LucideIcon;
}) {
  return (
    <section className="founder-card rounded-lg p-5 shadow-founder-soft">
      <div className="mb-4 flex items-center gap-2">
        <Icon size={18} aria-hidden="true" className="text-white/62" />
        <p className="text-sm font-black uppercase text-white/52">{label}</p>
      </div>
      <p className="text-base font-bold leading-7 text-white/82">{value}</p>
    </section>
  );
}

function StatRow({ stat }: { stat: Stat }) {
  if (typeof stat.value !== "number") {
    return (
      <div>
        <div className="mb-2 flex items-baseline justify-between gap-3">
          <p className="text-sm font-bold text-white/72">{stat.label}</p>
        </div>
        <p className="rounded-lg border border-white/10 bg-white/7 px-4 py-3 text-sm font-bold leading-6 text-white/78">
          {stat.value}
        </p>
      </div>
    );
  }

  const suffix = "suffix" in stat ? stat.suffix : "";

  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <p className="text-sm font-bold text-white/72">{stat.label}</p>
        <p className="text-sm font-black text-white">
          {stat.value}
          {suffix}
        </p>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-white/9">
        <div className="stat-bar h-full rounded-full" style={{ width: `${stat.value}%` }} />
      </div>
    </div>
  );
}
