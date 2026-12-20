import { useState, useEffect } from "react";
import { TEXT } from "../data/text.js";
import { navLogo } from "../images.js";
import { COLORS } from "../data/colors.js";
import { LangSwitch } from "./LangSwitch.jsx";
import { FlagEN } from "./FlagEN.jsx";
import { FlagFR } from "./FlagFR.jsx";

export function Nav({ onNavigate, lang, setLang, page }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const text = TEXT[lang].nav;
  useEffect(() => {
    const update = () => {
      setScrolled(window.scrollY > 10);
      const ids = ["about", "speakers", "schedule", "sponsorship", "afterparty"];
      let active = "";
      for (let id of ids) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= 100) {
          active = id;
        }
      }
      setActiveSection(active);
    };
    window.addEventListener("scroll", update);
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);
  const links = [
    text.about,
    text.speakers,
    text.schedule,
    text.sponsorship,
    text.becomeSponsor,
    text.cfp,
    text.tickets,
  ];
  const sectionByLink = {
    [text.speakers]: "speakers",
    [text.schedule]: "schedule",
    [text.sponsorship]: "sponsorship",
    [text.tickets]: "tickets",
  };
  const isActive = (value) =>
    value === text.sponsorship
      ? page === "sponsoring"
      : value === text.becomeSponsor
        ? page === "become-sponsor"
        : value === text.cfp
          ? false
          : value === text.tickets
            ? activeSection === "tickets"
            : activeSection === sectionByLink[value];
  const goToSection = (value) => (event) => {
    event.preventDefault();
    setMenuOpen(false);
    if (onNavigate) {
      onNavigate("home");
      setTimeout(() => {
        document.getElementById(value)?.scrollIntoView({
          behavior: "smooth",
        });
      }, 80);
    } else {
      document.getElementById(value)?.scrollIntoView({
        behavior: "smooth",
      });
    }
  };
  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? "rgba(255,255,255,0.75)" : "rgba(255,255,255,0)",
        backdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(20px) saturate(180%)" : "none",
        boxShadow: scrolled ? "0 1px 0 rgba(0,0,0,0.08)" : "none",
        height: "5rem",
      }}
    >
      <div className="max-w-6xl mx-auto h-full px-6 flex items-center justify-between">
        <a
          href="#"
          className="flex items-center no-underline"
          onClick={(event) => {
            if (onNavigate) {
              event.preventDefault();
              onNavigate("home");
            }
          }}
        >
          <img
            src={navLogo}
            alt="DevFest Luxembourg"
            width={500}
            height={144}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="h-8 md:h-9 lg:h-11 nav-logo-img"
            style={{
              width: "auto",
            }}
          />
        </a>
        <nav className="hidden md:flex items-center gap-1 nav-desktop">
          {links.map((item) =>
            item === text.about ? (
              <a
                key={item}
                href="#"
                onClick={(event) => {
                  event.preventDefault();
                  if (onNavigate) {
                    onNavigate("home");
                    setTimeout(
                      () =>
                        window.scrollTo({
                          top: 0,
                          behavior: "smooth",
                        }),
                      80,
                    );
                  } else {
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth",
                    });
                  }
                }}
                className="px-3 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap"
                style={{
                  color: COLORS.darkgray,
                }}
                onMouseEnter={(event) => {
                  event.currentTarget.style.background = COLORS.lightgray;
                  event.currentTarget.style.color = "#1a1a1a";
                }}
                onMouseLeave={(event) => {
                  event.currentTarget.style.background = "transparent";
                  event.currentTarget.style.color = COLORS.darkgray;
                }}
              >
                {item}
              </a>
            ) : item === text.cfp ? (
              <button
                key={item}
                onClick={() => document.getElementById("cfp-modal")?.showModal()}
                className="px-3 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap border-0 bg-transparent cursor-pointer"
                style={{
                  color: COLORS.darkgray,
                }}
                onMouseEnter={(event) => {
                  event.currentTarget.style.background = COLORS.lightgray;
                  event.currentTarget.style.color = "#1a1a1a";
                }}
                onMouseLeave={(event) => {
                  event.currentTarget.style.background = "transparent";
                  event.currentTarget.style.color = COLORS.darkgray;
                }}
              >
                {item}
              </button>
            ) : item === text.speakersNight ? (
              <a
                key={item}
                href="#afterparty"
                onClick={goToSection("afterparty")}
                className="h-10 inline-flex items-center ml-1 px-4 rounded-full text-sm font-bold text-white transition-all whitespace-nowrap grad-flow"
                style={{
                  background:
                    "linear-gradient(120deg, #f953c6 0%, #ff6fd8 25%, #b91d73 55%, #f953c6 100%) 0 50% / 300% 100%",
                  boxShadow: "0 2px 8px rgba(249,83,198,0.32)",
                }}
                onMouseEnter={(event) => {
                  event.currentTarget.style.transform = "translateY(-1px)";
                  event.currentTarget.style.boxShadow = "0 4px 16px rgba(249,83,198,0.55)";
                }}
                onMouseLeave={(event) => {
                  event.currentTarget.style.transform = "";
                  event.currentTarget.style.boxShadow = "0 2px 8px rgba(249,83,198,0.32)";
                }}
              >
                <span>{item}</span>
              </a>
            ) : item === text.sponsorship ? (
              <a
                key={item}
                href="#"
                onClick={(event) => {
                  event.preventDefault();
                  if (onNavigate) {
                    onNavigate("sponsoring");
                  }
                }}
                className="px-3 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap relative"
                style={{
                  color: isActive(item) ? COLORS.blue : COLORS.darkgray,
                  background: isActive(item) ? "rgba(66,133,244,0.08)" : "transparent",
                  fontWeight: isActive(item) ? 700 : undefined,
                }}
                onMouseEnter={(event) => {
                  if (!isActive(item)) {
                    event.currentTarget.style.background = COLORS.lightgray;
                    event.currentTarget.style.color = "#1a1a1a";
                  }
                }}
                onMouseLeave={(event) => {
                  if (!isActive(item)) {
                    event.currentTarget.style.background = "transparent";
                    event.currentTarget.style.color = COLORS.darkgray;
                  }
                }}
              >
                {item}
              </a>
            ) : item === text.becomeSponsor ? (
              <a
                key={item}
                href="#"
                onClick={(event) => {
                  event.preventDefault();
                  if (onNavigate) {
                    onNavigate("become-sponsor");
                  }
                }}
                className="px-3 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap relative"
                style={{
                  color: isActive(item) ? COLORS.blue : COLORS.darkgray,
                  background: isActive(item) ? "rgba(66,133,244,0.08)" : "transparent",
                  fontWeight: isActive(item) ? 700 : undefined,
                }}
                onMouseEnter={(event) => {
                  if (!isActive(item)) {
                    event.currentTarget.style.background = COLORS.lightgray;
                    event.currentTarget.style.color = "#1a1a1a";
                  }
                }}
                onMouseLeave={(event) => {
                  if (!isActive(item)) {
                    event.currentTarget.style.background = "transparent";
                    event.currentTarget.style.color = COLORS.darkgray;
                  }
                }}
              >
                {item}
              </a>
            ) : (
              <a
                key={item}
                href={`#${sectionByLink[item]}`}
                onClick={goToSection(sectionByLink[item])}
                className="px-3 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap relative"
                style={{
                  color: isActive(item) ? COLORS.blue : COLORS.darkgray,
                  background: isActive(item) ? "rgba(66,133,244,0.08)" : "transparent",
                  fontWeight: isActive(item) ? 700 : undefined,
                }}
                onMouseEnter={(event) => {
                  if (!isActive(item)) {
                    event.currentTarget.style.background = COLORS.lightgray;
                    event.currentTarget.style.color = "#1a1a1a";
                  }
                }}
                onMouseLeave={(event) => {
                  if (!isActive(item)) {
                    event.currentTarget.style.background = "transparent";
                    event.currentTarget.style.color = COLORS.darkgray;
                  }
                }}
              >
                {item}
              </a>
            ),
          )}
          {null}
          <div className="ml-1">
            <LangSwitch lang={lang} setLang={setLang} scrolled={scrolled} />
          </div>
        </nav>
        <button className="md:hidden p-2 nav-burger" aria-label="Menu" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6l12 12" stroke="#1a1a1a" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          ) : (
            <div className="w-6 flex flex-col gap-1.5">
              {[0, 1, 2].map((item) => (
                <span
                  key={item}
                  className="block h-0.5 rounded-full"
                  style={{
                    background: "#1a1a1a",
                  }}
                />
              ))}
            </div>
          )}
        </button>
      </div>
      {menuOpen && (
        <div
          className="md:hidden px-6 pb-4 flex flex-col gap-1 nav-mobile"
          style={{
            background: "rgba(255,255,255,0.95)",
            borderTop: "1px solid #f0f0f0",
          }}
        >
          {links.map((item) =>
            item === text.about ? (
              <a
                key={item}
                href="#"
                onClick={(event) => {
                  event.preventDefault();
                  setMenuOpen(false);
                  if (onNavigate) {
                    onNavigate("home");
                    setTimeout(
                      () =>
                        window.scrollTo({
                          top: 0,
                          behavior: "smooth",
                        }),
                      80,
                    );
                  } else {
                    window.scrollTo({
                      top: 0,
                      behavior: "smooth",
                    });
                  }
                }}
                className="py-3 text-sm font-medium"
                style={{
                  color: "#1a1a1a",
                  borderBottom: "1px solid #f8f8f8",
                }}
              >
                {item}
              </a>
            ) : item === text.cfp ? (
              <button
                key={item}
                onClick={() => {
                  setMenuOpen(false);
                  document.getElementById("cfp-modal")?.showModal();
                }}
                className="py-3 text-sm font-medium text-left border-0 bg-transparent cursor-pointer w-full"
                style={{
                  color: "#1a1a1a",
                  borderBottom: "1px solid #f8f8f8",
                }}
              >
                {item}
              </button>
            ) : item === text.sponsorship ? (
              <a
                key={item}
                href="#"
                onClick={(event) => {
                  event.preventDefault();
                  setMenuOpen(false);
                  if (onNavigate) {
                    onNavigate("sponsoring");
                  }
                }}
                className="py-3 text-sm font-medium flex items-center justify-between"
                style={{
                  color: isActive(item) ? COLORS.blue : "#1a1a1a",
                  fontWeight: isActive(item) ? 700 : undefined,
                  borderBottom: "1px solid #f8f8f8",
                }}
              >
                {item}
              </a>
            ) : item === text.becomeSponsor ? (
              <a
                key={item}
                href="#"
                onClick={(event) => {
                  event.preventDefault();
                  setMenuOpen(false);
                  if (onNavigate) {
                    onNavigate("become-sponsor");
                  }
                }}
                className="py-3 text-sm font-medium flex items-center justify-between"
                style={{
                  color: isActive(item) ? COLORS.blue : "#1a1a1a",
                  fontWeight: isActive(item) ? 700 : undefined,
                  borderBottom: "1px solid #f8f8f8",
                }}
              >
                {item}
              </a>
            ) : (
              <a
                key={item}
                href={`#${sectionByLink[item]}`}
                onClick={goToSection(sectionByLink[item])}
                className="py-3 text-sm font-medium flex items-center justify-between"
                style={{
                  color: isActive(item) ? COLORS.blue : "#1a1a1a",
                  fontWeight: isActive(item) ? 700 : undefined,
                  borderBottom: "1px solid #f8f8f8",
                }}
              >
                {item}
              </a>
            ),
          )}
          {null}
          <div className="lang-seg mt-4" role="radiogroup" aria-label="Language" data-active={lang}>
            <span className="lang-seg-pill" aria-hidden="true" />
            {["EN", "FR"].map((item) => (
              <button
                key={item}
                type="button"
                role="radio"
                aria-checked={lang === item}
                className={"lang-seg-opt" + (lang === item ? " is-on" : "")}
                onClick={() => setLang(item)}
              >
                {item === "EN" ? <FlagEN /> : <FlagFR />}
                <span>{item === "EN" ? "English" : "Français"}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
