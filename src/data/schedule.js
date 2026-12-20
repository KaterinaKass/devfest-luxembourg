import { COLORS } from "./colors.js";

export const SCHEDULE = [
  {
    time: "12:00",
    type: "break",
    title: "Doors Open · Registration & Welcome Coffee",
  },
  {
    time: "12:30",
    type: "plenary",
    title: "Opening Keynote — Welcome to DevFest Luxembourg 2027",
    speaker: "GDG Luxembourg Team",
    badge: "Keynote",
  },
  {
    time: "13:15",
    type: "tracks",
    auditorium: {
      title: "The Agentic Web: Making Your Site Ready for AI Agents",
      speaker: "Emily Carter",
      track: "Web",
      color: COLORS.blue,
    },
    circle: {
      title: "From Prompt to Production: Building Agents with Gemini and ADK",
      speaker: "Luca Bianchi",
      track: "AI",
      color: COLORS.red,
    },
    academy: {
      title: "Vibe Design with Google Stitch",
      desc: "From a prompt or a sketch to multi-screen UI and a clickable prototype",
      speaker: "Sarah Klein · Digital Learning Hub",
      track: "Stitch",
      color: COLORS.red,
    },
  },
  {
    time: "14:20",
    type: "tracks",
    auditorium: {
      title: "Managed Agents on Google Cloud: Run and Scale Agents in Production",
      speaker: "Vasilika Klimova",
      track: "Cloud",
      color: COLORS.green,
    },
    circle: {
      title: "GenUI with Flutter & Gemini: Interfaces That Build Themselves",
      speaker: "Alexander Weber",
      track: "Flutter",
      color: COLORS.yellow,
    },
    academy: {
      title: "Build Apps with Google AI Studio",
      desc: "Prototype a Gemini-powered app from a single prompt, no setup needed",
      speaker: "Julien Hoffmann · University of Luxembourg",
      track: "AI Studio",
      color: COLORS.green,
    },
  },
  {
    time: "15:05",
    type: "tracks",
    auditorium: {
      title: "Securing AI Agents: Identity, Permissions and Gateways",
      speaker: "Daniel Martin",
      track: "Security",
      color: COLORS.red,
    },
    circle: {
      title: "Designing for Agents: UX When the User Is an AI",
      speaker: "Laura Schmit",
      track: "Design",
      color: COLORS.blue,
    },
    academy: {
      title: "Stitch to Ship: From Design to Code",
      desc: "Turn Stitch designs into a working front end with AI Studio and Antigravity",
      speaker: "Ekaterina Kasakina · Hands-on workshop",
      track: "Workshop · Stitch",
      color: COLORS.blue,
    },
  },
  {
    time: "15:50",
    type: "break",
    title: "Lunch Break",
  },
  {
    time: "16:30",
    type: "tracks",
    auditorium: {
      title: "Android CLI & Agents in Android Studio: Ship Apps Faster",
      speaker: "Ethan Walker",
      track: "Android",
      color: COLORS.green,
    },
    circle: {
      title: "Building for Android XR Glasses: Your First Glanceable App",
      speaker: "Claire Dubois",
      track: "XR",
      color: "#9c27b0",
    },
    academy: {
      title: "Build Your First Agent with ADK",
      desc: "Create, test and deploy an AI agent with the Agent Development Kit on Google Cloud",
      speaker: "Nicolas Reding · University of Luxembourg",
      track: "ADK · Cloud",
      color: COLORS.green,
    },
  },
  {
    time: "17:00",
    type: "tracks",
    auditorium: {
      title: "Kotlin Multiplatform & Compose: One Codebase, Every Screen",
      speaker: "Sofia Novak",
      track: "Android",
      color: COLORS.green,
    },
    circle: {
      title: "Gemini Live API: Real-Time Voice and Vision in Your App",
      speaker: "Thomas Müller",
      track: "AI",
      color: COLORS.red,
    },
    academy: {
      title: "Agentic Coding with Google Antigravity",
      desc: "Plan, build and test a project together with AI agents in Antigravity",
      speaker: "Anna Kremer · University of Luxembourg",
      track: "Antigravity",
      color: "#9c27b0",
    },
  },
  {
    time: "17:30",
    type: "break",
    title: "Coffee Break",
  },
  {
    time: "17:45",
    type: "tracks",
    auditorium: {
      title: "Firebase + Gemini: Ship an AI Feature Without a Backend",
      speaker: "Marie Lefèvre",
      track: "Firebase",
      color: COLORS.yellow,
    },
    circle: {
      title: "Panel: Developer Careers in the Agentic Era",
      speaker: "Moderated Panel",
      track: "Career",
      color: "#9c27b0",
    },
    academy: [
      {
        title: "Gemini CLI for Everyday Dev Work",
        desc: "Prototype, refactor and deploy to Cloud Run straight from your terminal",
        speaker: "Paul Wagner · Digital Learning Hub",
        track: "Gemini CLI",
        color: COLORS.blue,
      },
    ],
  },
  {
    time: "18:15",
    type: "plenary",
    title: "Panel: Developer Tools in the AI Era",
    speaker: "All Speakers",
    badge: "Panel",
  },
  {
    time: "18:45",
    type: "plenary",
    title: "Closing Ceremony & Community Awards",
    speaker: "GDG Luxembourg Team",
    badge: "Closing",
  },
  {
    time: "19:00",
    type: "plenary",
    title: "After Party — Speakers Night",
    speaker:
      "The night is just getting started: open bar, DJ set & real conversations with finest tech minds. Tickets are limited.",
    badge: "After Party",
  },
];
