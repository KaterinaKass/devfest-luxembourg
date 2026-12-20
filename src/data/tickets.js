import { COLORS } from "./colors.js";

export const TICKETS = [
  {
    name: "Early Bird",
    price: "30€",
    badge: "✦ Current",
    accentColor: COLORS.green,
    badgeStyle: {
      background: "rgba(255,255,255,0.6)",
      color: "#1e7e34",
    },
    headerBg: "#34a853",
    rowBg: "#f0faf3",
    highlight: false,
  },
  {
    name: "Standard",
    price: "50€",
    badge: "✦ Current",
    accentColor: COLORS.blue,
    badgeStyle: {
      background: "rgba(255,255,255,0.6)",
      color: "#1557b0",
    },
    headerBg: "#4285f4",
    rowBg: "#eef4ff",
    highlight: false,
  },
  {
    name: "Group",
    price: "40€",
    badge: "From 4 tickets",
    accentColor: "#d97706",
    badgeStyle: {
      background: "rgba(255,255,255,0.6)",
      color: "#d97706",
    },
    headerBg: "#fbbc05",
    rowBg: "#fffbf0",
    highlight: false,
  },
  {
    name: "VIP",
    price: "100€",
    badge: "★ Premium",
    accentColor: "#5f6368",
    badgeStyle: {
      background: "rgba(255,255,255,0.6)",
      color: "#3c4043",
    },
    headerBg: "#5f6368",
    rowBg: "#f8f9fa",
    highlight: true,
  },
];

export const TICKET_PERKS = [
  {
    label: "Access to conference talks",
    tiers: [true, true, true, true],
  },
  {
    label: "Catering (coffee breaks and lunch)",
    tiers: [true, true, true, true],
  },
  {
    label: "Base goodies pack",
    tiers: [true, true, true, true],
  },
  {
    label: "Exclusive VIP goodies and merch",
    tiers: [false, false, false, true],
  },
  {
    label: "Reserved front-row seating",
    tiers: [false, false, false, true],
  },
  {
    label: "Speakers Night: After-Party",
    tiers: [false, false, false, true],
  },
];
