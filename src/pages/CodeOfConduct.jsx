import { useState, useEffect } from "react";
import { useText } from "../lang.js";
import { COLORS } from "../data/colors.js";
import { ContactModal } from "../components/ContactModal.jsx";
import { Nav } from "../components/Nav.jsx";
import { Footer } from "../components/Footer.jsx";

export function CodeOfConduct({ onNavigate, lang, setLang }) {
  const text = useText().coc;
  const [contactOpen, setContactOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("community-entities");
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  useEffect(() => {
    const ids = [
      "community-entities",
      "meeting-conduct",
      "assumption-of-risk",
      "media",
      "email-settings",
      "data-processing",
    ];
    const update = () => {
      let value = ids[0];
      for (let id of ids) {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= 160) {
          value = id;
        }
      }
      setActiveSection(value);
    };
    window.addEventListener("scroll", update, {
      passive: true,
    });
    update();
    return () => window.removeEventListener("scroll", update);
  }, []);
  const sections = [
    {
      id: "community-entities",
      icon: "groups",
      color: COLORS.blue,
      title: text.entitiesTitle,
      paragraphs: [text.entitiesBody],
    },
    {
      id: "meeting-conduct",
      icon: "verified_user",
      color: COLORS.red,
      title: text.conductTitle,
      paragraphs: [text.conductBody1, text.conductBody2],
    },
    {
      id: "assumption-of-risk",
      icon: "health_and_safety",
      color: COLORS.yellow,
      title: text.riskTitle,
      paragraphs: [text.riskBody],
    },
    {
      id: "media",
      icon: "photo_camera",
      color: COLORS.green,
      title: text.mediaTitle,
      paragraphs: [text.mediaBody],
    },
    {
      id: "email-settings",
      icon: "mail",
      color: COLORS.blue,
      title: text.emailTitle,
      paragraphs: [text.emailBody1, text.emailBody2],
    },
    {
      id: "data-processing",
      icon: "policy",
      color: COLORS.red,
      title: text.dataTitle,
      paragraphs: [text.dataBody],
    },
  ];
  return (
    <div
      style={{
        background: "#fff",
      }}
    >
      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        buttonBackground={COLORS.blue}
        buttonShadowColor={COLORS.blue}
      />
      <Nav onNavigate={onNavigate} lang={lang} setLang={setLang} page="coc" />
      <main>
        <section
          className="relative overflow-hidden pt-32 pb-16 sm:pt-36 sm:pb-20 px-6"
          style={{
            background: "linear-gradient(135deg, #ffffff 0%, #f5f7fb 58%, #eef5f1 100%)",
          }}
        >
          <div
            className="absolute rounded-full"
            style={{
              width: 420,
              height: 420,
              top: -250,
              right: -100,
              background: "rgba(66,133,244,0.12)",
              filter: "blur(60px)",
            }}
          />
          <div
            className="absolute rounded-full"
            style={{
              width: 340,
              height: 340,
              bottom: -250,
              left: "35%",
              background: "rgba(52,168,83,0.1)",
              filter: "blur(60px)",
            }}
          />
          <div className="max-w-6xl mx-auto relative grid lg:grid-cols-[1fr_380px] items-center gap-12 lg:gap-16">
            <div>
              <button
                onClick={() => onNavigate("home")}
                className="inline-flex items-center gap-2 mb-8 text-sm font-bold border-0 cursor-pointer px-3.5 py-2 rounded-full"
                style={{
                  color: COLORS.darkgray,
                  background: "#fff",
                  boxShadow: "0 3px 14px rgba(60,64,67,0.08)",
                }}
              >
                <span
                  className="material-icons"
                  style={{
                    fontSize: 18,
                  }}
                >
                  arrow_back
                </span>
                {text.backHome}
              </button>
              <span
                className="block w-fit text-xs font-black uppercase tracking-widest px-4 py-2 rounded-full mb-5"
                style={{
                  background: "#e8f0fe",
                  color: COLORS.blue,
                  border: "1px solid rgba(66,133,244,0.16)",
                }}
              >
                {text.eyebrow}
              </span>
              <h1
                className="font-black leading-[1.04] mb-6 max-w-3xl"
                style={{
                  fontSize: "clamp(40px, 6vw, 68px)",
                  letterSpacing: "-0.04em",
                  color: "#1a1a1a",
                }}
              >
                {text.heading}
              </h1>
              <p
                className="text-base sm:text-lg leading-relaxed max-w-2xl"
                style={{
                  color: COLORS.darkgray,
                }}
              >
                {text.subheading}
              </p>
            </div>
            <div className="relative hidden lg:flex items-center justify-end" aria-hidden="true">
              <div className="coc-hero-card relative w-72 h-72 lg:w-80 lg:h-80 rounded-[2.5rem] flex items-center justify-center coc-brand">
                <img
                  src="/images/coc/shield-braces.svg?v=2"
                  alt=""
                  draggable={false}
                  className="coc-hero-shield coc-b-main"
                />
                <img
                  src="/images/coc/heart-chip.svg"
                  alt=""
                  draggable={false}
                  className="coc-hero-heart coc-b-heart absolute"
                />
                <img
                  src="/images/coc/hash-chip.svg"
                  alt=""
                  draggable={false}
                  className="coc-b-hash absolute"
                />
                <img
                  src="/images/coc/asterisk.svg?v=2"
                  alt=""
                  draggable={false}
                  className="coc-b-ast absolute"
                />
              </div>
            </div>
          </div>
        </section>
        <section className="py-16 sm:py-20 px-6">
          <div className="max-w-5xl mx-auto">
            <div
              className="rounded-3xl overflow-hidden mb-14"
              style={{
                border: "1.5px solid #e8eaed",
                boxShadow: "0 12px 40px rgba(60,64,67,0.08)",
              }}
            >
              <div
                className="h-1.5"
                style={{
                  background: `linear-gradient(to right, ${COLORS.blue}, ${COLORS.red}, ${COLORS.yellow}, ${COLORS.green})`,
                }}
              />
              <div className="p-7 sm:p-10">
                <h2
                  className="font-black text-2xl sm:text-3xl mb-5"
                  style={{
                    color: "#1a1a1a",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {text.termsTitle}
                </h2>
                <div
                  className="space-y-4 text-base leading-relaxed"
                  style={{
                    color: COLORS.darkgray,
                  }}
                >
                  <p>{text.intro1}</p>
                  <p>{text.intro2}</p>
                  <p>{text.intro3}</p>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-10">
              <aside className="hidden lg:block">
                <div
                  className="sticky top-28 rounded-2xl p-5"
                  style={{
                    background: COLORS.lightgray,
                    border: "1px solid #e8eaed",
                  }}
                >
                  <p
                    className="text-xs font-black uppercase tracking-widest mb-4"
                    style={{
                      color: "#9aa0a6",
                    }}
                  >
                    {text.onPage}
                  </p>
                  <nav className="flex flex-col gap-1">
                    {sections.map((item) => {
                      const isActive = activeSection === item.id;
                      return (
                        <a
                          key={item.id}
                          href={`#${item.id}`}
                          aria-current={isActive ? "location" : undefined}
                          onClick={() => setActiveSection(item.id)}
                          className="px-3 py-2 rounded-lg text-sm font-medium transition-all"
                          style={{
                            color: isActive ? COLORS.blue : COLORS.darkgray,
                            background: "transparent",
                            fontWeight: isActive ? 700 : 500,
                          }}
                          onMouseEnter={(event) => {
                            if (!isActive) {
                              event.currentTarget.style.color = COLORS.green;
                            }
                          }}
                          onMouseLeave={(event) => {
                            if (!isActive) {
                              event.currentTarget.style.color = COLORS.darkgray;
                            }
                          }}
                        >
                          {item.title}
                        </a>
                      );
                    })}
                  </nav>
                </div>
              </aside>
              <div className="flex flex-col gap-6">
                {sections.map((item) => (
                  <article
                    key={item.id}
                    id={item.id}
                    className="scroll-mt-28 rounded-2xl p-6 sm:p-8"
                    style={{
                      background: "#fff",
                      border: "1.5px solid #e8eaed",
                      boxShadow: "0 5px 24px rgba(60,64,67,0.05)",
                    }}
                  >
                    <div className="flex items-start gap-4 sm:gap-5">
                      <div
                        className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0"
                        style={{
                          background: `${item.color}14`,
                          color: item.color,
                        }}
                      >
                        <span
                          className="material-icons"
                          style={{
                            fontSize: 23,
                          }}
                        >
                          {item.icon}
                        </span>
                      </div>
                      <div>
                        <h2
                          className="font-black text-xl sm:text-2xl mb-3 leading-tight"
                          style={{
                            color: "#1a1a1a",
                          }}
                        >
                          {item.title}
                        </h2>
                        <div
                          className="space-y-4 text-sm sm:text-base leading-relaxed"
                          style={{
                            color: COLORS.darkgray,
                          }}
                        >
                          {item.paragraphs.map((item2) => (
                            <p key={item2}>{item2}</p>
                          ))}
                          {item.id === "data-processing" && (
                            <a
                              href="https://policies.google.com/privacy"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 font-bold"
                              style={{
                                color: COLORS.blue,
                              }}
                            >
                              Google Privacy Policy
                              <span
                                className="material-icons"
                                style={{
                                  fontSize: 16,
                                }}
                              >
                                open_in_new
                              </span>
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
            <div
              className="mt-14 rounded-3xl p-7 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
              style={{
                background: "#1a1a2e",
                color: "#fff",
              }}
            >
              <div className="max-w-2xl">
                <p
                  className="text-xs font-black uppercase tracking-widest mb-2"
                  style={{
                    color: "#8ab4f8",
                  }}
                >
                  {text.eyebrow}
                </p>
                <h2 className="font-black text-xl sm:text-3xl mb-3 leading-tight text-balance">
                  {text.contactTitle}
                </h2>
                <p
                  className="text-sm sm:text-base leading-relaxed"
                  style={{
                    color: "rgba(255,255,255,0.65)",
                  }}
                >
                  {(() => {
                    const contactText = text.contactBody;
                    const splitAt = contactText.indexOf("respond ");
                    return splitAt > 0
                      ? [
                          contactText.slice(0, splitAt),
                          <br key="br" className="coc-br" />,
                          contactText.slice(splitAt),
                        ]
                      : contactText;
                  })()}
                </p>
              </div>
              <button
                onClick={() => setContactOpen(true)}
                className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full font-bold text-sm border-0 cursor-pointer coc-contact-btn"
                style={{
                  color: "#fff",
                }}
              >
                <span
                  className="material-icons"
                  style={{
                    fontSize: 18,
                  }}
                >
                  mail
                </span>
                {text.contactButton}
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
