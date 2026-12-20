import { useState, useEffect } from "react";
import { useText } from "../lang.js";
import { PACKAGES } from "../data/packages.js";
import { ContactModal } from "../components/ContactModal.jsx";
import { CfpModal } from "../components/CfpModal.jsx";
import { Nav } from "../components/Nav.jsx";
import { COLORS } from "../data/colors.js";
import { PkgCompare } from "../components/PkgCompare.jsx";
import { AfterPartySlider } from "../components/AfterPartySlider.jsx";
import { Partners } from "../components/Partners.jsx";
import { Footer } from "../components/Footer.jsx";

export function BecomeSponsor({ onNavigate, lang, setLang }) {
  const text = useText().sponsoring;
  const copy = text;
  PACKAGES.map((item) => ({
    ...item,
    perks: item.perkKeys.map((item2) => (item2 ? (copy[item2] ?? null) : null)),
  }));
  const [contactOpen, setContactOpen] = useState(false);
  const [contactOptions, setContactOptions] = useState(null);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div
      style={{
        background: "#fff",
      }}
    >
      <ContactModal
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        initialMessage={contactOptions?.initialMessage}
        buttonBackground={contactOptions?.buttonBackground}
        buttonShadowColor={contactOptions?.buttonShadowColor}
      />
      <CfpModal />
      <Nav
        onNavigate={onNavigate}
        lang={lang ?? "EN"}
        setLang={setLang ?? (() => {})}
        page="become-sponsor"
      />
      <section
        className="sponsor-hero pt-36 pb-4 px-6 text-center"
        style={{
          background: "#fff",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <span
            className="inline-block text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full mb-6"
            style={{
              background: "#e8f0fe",
              color: COLORS.blue,
            }}
          >
            {copy.sponsorPageBadge}
          </span>
          <h1
            className="font-black mb-4 leading-tight"
            style={{
              fontSize: "clamp(36px, 5vw, 64px)",
              color: "#1a1a1a",
              letterSpacing: "-0.03em",
            }}
          >
            {copy.sponsorPageWhyHeading}
          </h1>
          <p
            className="text-lg font-semibold max-w-2xl mx-auto mb-0 leading-relaxed"
            style={{
              color: COLORS.darkgray,
            }}
          >
            {text.packagesHeading}
          </p>
        </div>
      </section>
      <section
        id="packages"
        className="py-20 px-6"
        style={{
          background: COLORS.lightgray,
        }}
      >
        <div className="max-w-6xl mx-auto">
          {(() => {
            const list = [
              {
                label: copy.perk_ack,
                bronze: copy.perk_ack,
                silver: copy.perk_ack,
                gold: copy.perk_ack,
              },
              {
                label: copy.perk_post,
                bronze: copy.perk_post,
                silver: copy.perk_post,
                gold: copy.perk_post,
              },
              {
                label: copy.perk_logo,
                bronze: copy.perk_logo,
                silver: copy.perk_logo,
                gold: copy.perk_logo,
              },
              {
                label: copy.perk_table,
                bronze: copy.perk_table,
                silver: copy.perk_table5,
                gold: copy.perk_table7,
              },
              {
                label: copy.perk_recap,
                bronze: copy.perk_recap,
                silver: copy.perk_recap,
                gold: copy.perk_recap,
              },
              {
                label: copy.perk_interview,
                bronze: null,
                silver: copy.perk_interview,
                gold: copy.perk_interview,
              },
              {
                label: copy.perk_tickets2,
                bronze: copy.perk_tickets2,
                silver: copy.perk_tickets4,
                gold: copy.perk_tickets8,
              },
              {
                label: copy.perk_dinner2,
                bronze: null,
                silver: copy.perk_dinner2,
                gold: copy.perk_dinner2,
              },
              {
                label: copy.perk_screen,
                bronze: null,
                silver: null,
                gold: copy.perk_screen,
              },
              {
                label: copy.perk_spot,
                bronze: null,
                silver: null,
                gold: copy.perk_spot,
              },
              {
                label: copy.perk_award,
                bronze: null,
                silver: null,
                gold: copy.perk_award,
              },
            ];
            return (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-start">
                {[
                  {
                    name: "Bronze",
                    price: "€1,000",
                    color: "#b5651d",
                    headerBg: "linear-gradient(135deg, #cd7f32 0%, #a0522d 100%)",
                    slots: text.slots5,
                    featureKey: "bronze",
                    cta: text.chooseBronze,
                    message:
                      (lang ?? "EN") === "FR"
                        ? "Je souhaite devenir sponsor Bronze."
                        : "I want to become a Bronze Sponsor.",
                  },
                  {
                    name: "Silver",
                    price: "€2,500",
                    color: "#757575",
                    headerBg: "linear-gradient(135deg, #9e9e9e 0%, #616161 100%)",
                    slots: text.slots3,
                    featureKey: "silver",
                    cta: text.chooseSilver,
                    message:
                      (lang ?? "EN") === "FR"
                        ? "Je souhaite devenir sponsor Silver."
                        : "I want to become a Silver Sponsor.",
                  },
                  {
                    name: "Gold",
                    price: "€5,000",
                    color: "#f0a500",
                    headerBg: "linear-gradient(135deg, #fbbc05 0%, #f0a500 100%)",
                    slots: text.slots1,
                    featureKey: "gold",
                    cta: text.chooseGold,
                    message:
                      (lang ?? "EN") === "FR"
                        ? "Je souhaite devenir sponsor Gold."
                        : "I want to become a Gold Sponsor.",
                  },
                ].map((item) => {
                  const isActive = item.name === "Gold";
                  return (
                    <div
                      key={item.name}
                      className={`rounded-2xl overflow-hidden flex flex-col bg-white pkg-card pkg-card-${String(
                        item.name,
                      )
                        .toLowerCase()
                        .replace(/[^a-z]/g, "")}`}
                      style={{
                        border: isActive ? `2px solid ${item.color}` : "1.5px solid #e8eaed",
                        boxShadow: isActive ? `0 8px 32px ${item.color}30` : "0 2px 8px rgba(0,0,0,0.05)",
                      }}
                    >
                      <div
                        className="px-6 pt-6 pb-4 pkg-head"
                        style={{
                          background: item.headerBg,
                        }}
                      >
                        <p
                          className="text-xs font-black uppercase tracking-widest mb-1"
                          style={{
                            color: "rgba(255,255,255,0.75)",
                          }}
                        >
                          {item.name}
                        </p>
                        <p
                          className="font-black leading-none mb-1"
                          style={{
                            fontSize: 38,
                            color: "#fff",
                            letterSpacing: "-0.02em",
                          }}
                        >
                          {item.price}
                        </p>
                        <p
                          className="text-xs font-medium"
                          style={{
                            color: "rgba(255,255,255,0.7)",
                          }}
                        >
                          {item.slots}
                        </p>
                      </div>
                      <div className="px-6 py-4 flex flex-col flex-1">
                        {list.map((item2, index) => {
                          const value = item2[item.featureKey];
                          const value2 = value !== null;
                          return (
                            <div key={index} className="flex items-center gap-3 py-1.5">
                              {value2 ? (
                                <svg
                                  className="shrink-0"
                                  width="15"
                                  height="15"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                >
                                  <path
                                    d="M5 13l4 4L19 7"
                                    stroke={item.color}
                                    strokeWidth="2.5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              ) : (
                                <svg
                                  className="shrink-0"
                                  width="15"
                                  height="15"
                                  viewBox="0 0 24 24"
                                  fill="none"
                                >
                                  <line
                                    x1="6"
                                    y1="12"
                                    x2="18"
                                    y2="12"
                                    stroke="#bdc1c6"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                  />
                                </svg>
                              )}
                              <span
                                className="text-sm leading-snug"
                                style={{
                                  color: value2 ? "#1a1a1a" : "#bdc1c6",
                                }}
                              >
                                {value2 ? value : item2.label}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                      <div className="px-6 pb-6 pt-2">
                        <button
                          type="button"
                          onClick={() => {
                            setContactOptions({
                              initialMessage: item.message,
                              buttonBackground: item.headerBg,
                              buttonShadowColor: item.color,
                            });
                            setContactOpen(true);
                          }}
                          className={`sponsorship-package-cta pkg-btn pkg-tier pkg-tier-${String(item.name)
                            .toLowerCase()
                            .replace(
                              /[^a-z]/g,
                              "",
                            )}${isActive ? " pkg-btn-gold" : ""} block w-full text-center py-3 rounded-xl text-sm font-bold text-white cursor-pointer border-0`}
                          style={{
                            background: item.headerBg,
                          }}
                        >
                          {item.cta}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            );
          })()}
          <PkgCompare t={copy} />
          <div className="pkg-group-note">
            <span className="pkg-group-icon" aria-hidden="true">
              <span className="material-icons">groups</span>
            </span>
            <div className="pkg-group-text">
              <p className="pkg-group-title">{useText().sponsoring.groupTitle}</p>
              <p className="pkg-group-body">{useText().sponsoring.groupBody}</p>
            </div>
          </div>
        </div>
      </section>
      <section
        id="packages-without-table"
        className="pt-0 pb-16 px-6"
        style={{
          background: COLORS.lightgray,
        }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <span
              className="inline-block text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full mb-5"
              style={{
                background: "#fce8e6",
                color: COLORS.red,
              }}
            >
              {copy.nt_badge}
            </span>
            <h2
              className="font-black mb-2"
              style={{
                fontSize: "clamp(22px, 3vw, 38px)",
                color: "#1a1a1a",
                letterSpacing: "-0.02em",
              }}
            >
              {copy.nt_heading}
            </h2>
            <p
              className="text-base max-w-xl"
              style={{
                color: COLORS.darkgray,
              }}
            >
              {copy.nt_sub}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                title: copy.mg_title,
                when: copy.mg_when,
                desc: copy.mg_desc,
                items: [copy.mg_b1, copy.mg_b2, copy.mg_b3],
                note: copy.mg_note,
                message: copy.mg_msg,
                icon: "celebration",
                accent: COLORS.red,
              },
              {
                title: copy.sd_title,
                when: copy.sd_when,
                desc: copy.sd_desc,
                items: [copy.sd_b1, copy.sd_b2, copy.sd_b3],
                message: copy.sd_msg,
                icon: "restaurant",
                accent: COLORS.blue,
              },
              {
                title: copy.vr_title,
                when: copy.vr_when,
                desc: copy.vr_desc,
                items: [copy.vr_b1, copy.vr_b2, copy.vr_b3],
                message: copy.vr_msg,
                icon: "language",
                accent: COLORS.green,
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-6 flex flex-col gap-4 top-accent"
                style={{
                  "--top-accent": item.accent,
                  boxShadow: "0 0 0 1.5px #e8eaed, 0 2px 8px rgba(0,0,0,0.05)",
                }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: `${item.accent}14`,
                    }}
                  >
                    <span
                      className="material-icons"
                      style={{
                        fontSize: 22,
                        color: item.accent,
                      }}
                    >
                      {item.icon}
                    </span>
                  </div>
                  <div>
                    <h3
                      className="font-black text-base"
                      style={{
                        color: "#1a1a1a",
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {item.title}
                    </h3>
                    <p
                      className="text-xs font-semibold"
                      style={{
                        color: item.accent,
                      }}
                    >
                      {item.when}
                    </p>
                  </div>
                </div>
                <p
                  className="text-sm leading-relaxed"
                  style={{
                    color: COLORS.darkgray,
                  }}
                >
                  {item.desc}
                </p>
                <ul className="flex flex-col gap-2">
                  {item.items.map((item2) => (
                    <li key={item2} className="flex items-start gap-2.5">
                      <svg className="mt-0.5 shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="10" fill={item.accent} />
                        <path
                          d="M7 12l3.5 3.5L17 8"
                          stroke="#fff"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span
                        className="text-sm leading-snug font-medium"
                        style={{
                          color: "#3c4043",
                        }}
                      >
                        {item2}
                      </span>
                    </li>
                  ))}
                </ul>
                {item.note ? (
                  <p
                    className="text-xs leading-relaxed"
                    style={{
                      color: "#80868b",
                    }}
                  >
                    {item.note}
                  </p>
                ) : null}
                <div className="mt-auto pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setContactOptions({
                        initialMessage: item.message,
                        buttonBackground: item.accent,
                        buttonShadowColor: item.accent,
                      });
                      setContactOpen(true);
                    }}
                    className="form-submit-flow nt-cta block w-full text-center py-3 px-4 text-sm font-bold text-white rounded-xl cursor-pointer border-0"
                    style={{
                      background: `linear-gradient(120deg, ${item.accent} 0%, color-mix(in srgb, ${item.accent} 62%, #fff) 28%, ${item.accent} 52%, color-mix(in srgb, ${item.accent} 72%, #000) 78%, ${item.accent} 100%) 0 50% / 300% 100%`,
                      "--nt": item.accent,
                    }}
                  >
                    {copy.nt_price}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section
        id="why-partner"
        className="pt-0 pb-16 px-6"
        style={{
          background: COLORS.lightgray,
        }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <span
              className="inline-block text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full mb-5"
              style={{
                background: "#e8f0fe",
                color: COLORS.blue,
              }}
            >
              Why partner
            </span>
            <h2
              className="font-black mb-2"
              style={{
                fontSize: "clamp(22px, 3vw, 38px)",
                color: "#1a1a1a",
                letterSpacing: "-0.02em",
              }}
            >
              What your brand gets
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
            {[
              {
                color: COLORS.blue,
                icon: "visibility",
                title: text.vp1,
                desc: text.vp1desc,
              },
              {
                color: COLORS.red,
                icon: "groups",
                title: text.vp2,
                desc: text.vp2desc,
              },
              {
                color: COLORS.green,
                icon: "handshake",
                title: text.vp3,
                desc: text.vp3desc,
              },
            ].map(({ color, icon, title, desc }) => (
              <div
                key={title}
                className="rounded-2xl bg-white overflow-hidden flex flex-col"
                style={{
                  boxShadow: `0 4px 24px ${color}18`,
                  border: `1.5px solid ${color}30`,
                }}
              >
                <div
                  className="h-1.5 w-full"
                  style={{
                    background: color,
                  }}
                />
                <div className="p-7 flex flex-col gap-4 flex-1">
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center"
                    style={{
                      background: `${color}12`,
                      color,
                    }}
                  >
                    <span
                      className="material-icons"
                      style={{
                        fontSize: 24,
                      }}
                    >
                      {icon}
                    </span>
                  </div>
                  <h3
                    className="font-black text-xl leading-tight"
                    style={{
                      color: "#1a1a1a",
                    }}
                  >
                    {title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed flex-1"
                    style={{
                      color: COLORS.darkgray,
                    }}
                  >
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section
        id="how-it-works"
        className="pt-0 px-6 pb-16 md:pb-24"
        style={{
          background: COLORS.lightgray,
        }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-14">
            <span
              className="inline-block text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full mb-5"
              style={{
                background: "#e8f0fe",
                color: COLORS.blue,
              }}
            >
              {copy.sponsorPageHowItWorks}
            </span>
            <h2
              className="font-black leading-tight"
              style={{
                fontSize: "clamp(28px, 4vw, 48px)",
                color: "#1a1a1a",
                letterSpacing: "-0.03em",
              }}
            >
              {copy.stepsHeading}
            </h2>
            <p
              className="text-base max-w-lg mx-auto mt-3"
              style={{
                color: COLORS.darkgray,
              }}
            >
              {copy.sponsorPageSteps}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 mb-14">
            {[
              {
                num: "01",
                color: COLORS.blue,
                title: copy.step1title,
                desc: copy.step1desc,
              },
              {
                num: "02",
                color: COLORS.red,
                title: copy.step2title,
                desc: copy.step2desc,
              },
              {
                num: "03",
                color: COLORS.yellow,
                title: copy.step3title,
                desc: copy.step3desc,
              },
              {
                num: "04",
                color: COLORS.green,
                title: copy.step4title,
                desc: copy.step4desc,
              },
            ].map(({ num, color, title, desc }) => (
              <div
                key={num}
                className="bg-white rounded-2xl p-6 flex flex-col gap-3 top-accent"
                style={{
                  "--top-accent": color,
                  boxShadow: "0 1px 4px rgba(0,0,0,0.07)",
                }}
              >
                <span
                  className="font-black text-3xl"
                  style={{
                    color,
                    letterSpacing: "-0.04em",
                  }}
                >
                  {num}
                </span>
                <h3
                  className="font-bold text-base leading-snug"
                  style={{
                    color: "#1a1a1a",
                  }}
                >
                  {title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{
                    color: COLORS.darkgray,
                  }}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
          <AfterPartySlider descOverride={copy.sponsorAfterpartyDesc} />
          <div
            className="mt-10 rounded-3xl overflow-hidden relative"
            style={{
              background: "#fff",
              boxShadow: "0 4px 32px rgba(0,0,0,0.07), 0 1px 4px rgba(0,0,0,0.04)",
              border: "1.5px solid #e8eaed",
            }}
          >
            <div
              style={{
                height: 4,
                background: `linear-gradient(90deg, ${COLORS.blue} 0%, ${COLORS.green} 33%, ${COLORS.yellow} 66%, ${COLORS.red} 100%)`,
              }}
            />
            <div className="px-8 md:px-16 py-12 md:py-14 text-center">
              <p
                className="text-xs font-semibold uppercase mb-4"
                style={{
                  color: COLORS.darkgray,
                  letterSpacing: "0.12em",
                }}
              >
                {copy.sponsorPageReadyCta}
              </p>
              <h2
                className="font-black mb-4 leading-tight"
                style={{
                  fontSize: "clamp(26px, 3.5vw, 44px)",
                  letterSpacing: "-0.02em",
                  color: "#1a1a1a",
                }}
              >
                {copy.sponsorPageBuildTogether}
              </h2>
              <p
                className="text-base mb-10 leading-relaxed max-w-xl mx-auto"
                style={{
                  color: COLORS.darkgray,
                }}
              >
                {copy.sponsorPageBuildDesc}
              </p>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 w-full max-w-sm sm:max-w-none mx-auto">
                <button
                  onClick={() => {
                    setContactOptions(null);
                    setContactOpen(true);
                  }}
                  className="sponsor-cta-action btn-register w-full sm:w-auto h-14 inline-flex items-center justify-center gap-2 px-8 rounded-full font-bold text-base cursor-pointer border-none"
                  style={{
                    whiteSpace: "nowrap",
                  }}
                >
                  {copy.sponsorPageBecomeSponsor}
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 12h14M13 6l6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <a
                  href={copy.deckPdfUrl}
                  download={copy.deckPdfName}
                  className="sponsor-cta-action w-full sm:w-auto h-14 inline-flex items-center justify-center gap-2 px-8 rounded-full font-bold text-base transition-all cursor-pointer"
                  style={{
                    background: COLORS.lightgray,
                    color: "#1a1a1a",
                    border: "1.5px solid #e8eaed",
                    whiteSpace: "nowrap",
                    textDecoration: "none",
                  }}
                  onMouseEnter={(event) => {
                    event.currentTarget.style.background = "#e8eaed";
                  }}
                  onMouseLeave={(event) => {
                    event.currentTarget.style.background = COLORS.lightgray;
                  }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#1a1a1a"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <polyline points="7 10 12 15 17 10" />
                    <line x1="12" y1="15" x2="12" y2="3" />
                  </svg>
                  {copy.sponsorPageDownloadDeck}
                </a>
              </div>
              <p
                className="text-sm mt-6"
                style={{
                  color: "#bdc1c6",
                }}
              >
                {text.reply}
              </p>
            </div>
          </div>
        </div>
      </section>
      <section
        id="more-ways"
        className="pt-0 pb-16 px-6"
        style={{
          background: COLORS.lightgray,
        }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <span
              className="inline-block text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full mb-5"
              style={{
                background: "#e6f4ea",
                color: COLORS.green,
              }}
            >
              {copy.mw_badge}
            </span>
            <h2
              className="font-black mb-2"
              style={{
                fontSize: "clamp(22px, 3vw, 38px)",
                color: "#1a1a1a",
                letterSpacing: "-0.02em",
              }}
            >
              {copy.mw_heading}
            </h2>
            <p
              className="text-base max-w-xl"
              style={{
                color: COLORS.darkgray,
              }}
            >
              {copy.mw_sub}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                title: copy.mw1_title,
                desc: copy.mw1_desc,
                icon: "handshake",
                accent: COLORS.blue,
                target: "partnership-options",
              },
              {
                title: copy.mw2_title,
                desc: copy.mw2_desc,
                icon: "groups",
                accent: "#4f46e5",
                target: "team-participation",
              },
              {
                title: copy.mw3_title,
                desc: copy.mw3_desc,
                icon: "tune",
                accent: COLORS.green,
                target: "custom-partnerships",
              },
            ].map((item) => (
              <button
                key={item.title}
                type="button"
                onClick={() => {
                  onNavigate("sponsoring");
                  setTimeout(() => {
                    const element = document.getElementById(item.target);
                    if (element) {
                      window.scrollTo({
                        top: element.getBoundingClientRect().top + window.scrollY - 90,
                        behavior: "smooth",
                      });
                    }
                  }, 150);
                }}
                className="text-left bg-white rounded-2xl p-6 flex flex-col gap-3 cursor-pointer"
                style={{
                  border: "1.5px solid #e8eaed",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    background: `${item.accent}14`,
                  }}
                >
                  <span
                    className="material-icons"
                    style={{
                      fontSize: 22,
                      color: item.accent,
                    }}
                  >
                    {item.icon}
                  </span>
                </div>
                <h3
                  className="font-black text-base"
                  style={{
                    color: "#1a1a1a",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {item.title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{
                    color: COLORS.darkgray,
                  }}
                >
                  {item.desc}
                </p>
                <span
                  className="mt-auto text-sm font-bold"
                  style={{
                    color: item.accent,
                  }}
                >
                  {copy.mw_link + " →"}
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>
      <Partners />
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
