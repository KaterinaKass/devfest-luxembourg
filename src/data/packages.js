import { COLORS } from "./colors.js";

export const PACKAGES = [
  {
    name: "Bronze",
    price: "€1,000",
    color: "#b5651d",
    headerBg: "linear-gradient(135deg, #cd7f32 0%, #a0522d 100%)",
    perkKeys: ["perk_ack", "perk_post", "perk_logo", "perk_table", "perk_recap", "perk_tickets2"],
  },
  {
    name: "Silver",
    price: "€2,500",
    color: "#757575",
    headerBg: "linear-gradient(135deg, #9e9e9e 0%, #616161 100%)",
    perkKeys: [
      "perk_ack",
      "perk_post",
      "perk_logo",
      "perk_table5",
      "perk_recap",
      "perk_interview",
      "perk_tickets4",
      "perk_dinner2",
    ],
  },
  {
    name: "Gold",
    price: "€5,000",
    color: "#f0a500",
    headerBg: "linear-gradient(135deg, #fbbc05 0%, #f0a500 100%)",
    perkKeys: [
      "perk_ack",
      "perk_post",
      "perk_logo",
      "perk_table7",
      "perk_recap",
      "perk_interview",
      "perk_tickets8",
      "perk_dinner2",
      "perk_screen",
      "perk_spot",
      "perk_award",
    ],
  },
];

export const PACKAGE_FEATURES = [
  "Official acknowledgements, website and posters",
  "Dedicated post on LinkedIn and Instagram",
  "Partner Space",
  "Logo on T-shirts, badges and YouTube",
  "2m screen in the networking space",
  "LinkedIn interview video",
  "Entrance tickets",
  "Speakers/sponsors dinner",
  "Intro video before a talk",
];

export function getPartnerFormats(text) {
  const copy = text.sponsoring;
  return [
    {
      title: copy.fp1title,
      sub: copy.fp1sub,
      tag: copy.fp1tag,
      color: COLORS.blue,
      icon: "newspaper",
      intro: copy.fp1c1,
      contribute: [copy.fp1c1, copy.fp1c2, copy.fp1c3],
      receive: [copy.fp1r1, copy.fp1r2, copy.fp1r3],
    },
    {
      title: copy.fp2title,
      sub: copy.fp2sub,
      tag: copy.fp2tag,
      color: COLORS.red,
      icon: "groups",
      intro: copy.fp2c1,
      contribute: [copy.fp2c1, copy.fp2c2, copy.fp2c3],
      receive: [copy.fp2r1, copy.fp2r2, copy.fp2r3],
    },
    {
      title: copy.fp3title,
      sub: copy.fp3sub,
      tag: copy.fp3tag,
      color: COLORS.yellow,
      icon: "videocam",
      intro: copy.fp3c1,
      contribute: [copy.fp3c1, copy.fp3c2, copy.fp3c3],
      receive: [copy.fp3r1, copy.fp3r2, copy.fp3r3],
    },
    {
      title: copy.fp4title,
      sub: copy.fp4sub,
      tag: copy.fp4tag,
      color: COLORS.green,
      icon: "card_giftcard",
      intro: copy.fp4c1,
      contribute: [copy.fp4c1, copy.fp4c2, copy.fp4c3],
      receive: [copy.fp4r1, copy.fp4r2, copy.fp4r3],
    },
  ];
}

export function getTeamModal(text) {
  const copy = text.sponsoring;
  return {
    title: copy.teamModalTitle,
    color: COLORS.blue,
    icon: "groups",
    intro: copy.teamDesc,
    contributeLabel: copy.contributeLabel,
    contribute: [copy.teamC1, copy.teamC2, copy.teamC3],
    receive: [copy.teamR1, copy.teamR2, copy.teamR3],
  };
}
