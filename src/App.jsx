import { useState } from "react";
import { SponsorDeck } from "./pages/SponsorDeck.jsx";
import { BecomeSponsor } from "./pages/BecomeSponsor.jsx";
import { Partnership } from "./pages/Partnership.jsx";
import { CodeOfConduct } from "./pages/CodeOfConduct.jsx";
import { Nav } from "./components/Nav.jsx";
import { Hero } from "./components/Hero.jsx";
import { About } from "./components/About.jsx";
import { WhatToExpect } from "./components/WhatToExpect.jsx";
import { CallForPapers } from "./components/CallForPapers.jsx";
import { Speakers } from "./components/Speakers.jsx";
import { Schedule } from "./components/Schedule.jsx";
import { Register } from "./components/Register.jsx";
import { Venue } from "./components/Venue.jsx";
import { Tickets } from "./components/Tickets.jsx";
import { AfterParty } from "./components/AfterParty.jsx";
import { Organizers } from "./components/Organizers.jsx";
import { Partners } from "./components/Partners.jsx";
import { CommunityJoinSection } from "./components/CommunityJoinSection.jsx";
import { MoreAboutDevFest } from "./components/MoreAboutDevFest.jsx";
import { Footer } from "./components/Footer.jsx";
import { LangContext } from "./lang.js";

export function App() {
  const [page, setPage] = useState("home");
  const [lang, setLang] = useState("EN");
  const onNavigate = (nextPage) => {
    setPage(nextPage);
    window.scrollTo(0, 0);
  };
  const content =
    page === "deck" ? (
      <SponsorDeck onNavigate={onNavigate} />
    ) : page === "become-sponsor" ? (
      <BecomeSponsor onNavigate={onNavigate} lang={lang} setLang={setLang} />
    ) : page === "sponsoring" ? (
      <Partnership onNavigate={onNavigate} lang={lang} setLang={setLang} />
    ) : page === "coc" ? (
      <CodeOfConduct onNavigate={onNavigate} lang={lang} setLang={setLang} />
    ) : (
      <div>
        <Nav onNavigate={onNavigate} lang={lang} setLang={setLang} page={page} />
        <Hero onNavigate={onNavigate} />
        <About />
        <WhatToExpect />
        <CallForPapers />
        <Speakers />
        <Schedule />
        <Register />
        <Venue />
        <Tickets />
        <AfterParty />
        <Organizers />
        <Partners />
        <CommunityJoinSection />
        <MoreAboutDevFest />
        <Footer onNavigate={onNavigate} />
      </div>
    );
  return <LangContext.Provider value={lang}>{content}</LangContext.Provider>;
}
