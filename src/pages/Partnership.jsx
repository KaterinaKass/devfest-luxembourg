import { useState, useEffect } from "react";
import { useText } from "../lang.js";
import { COLORS } from "../data/colors.js";
import { ContactModal } from "../components/ContactModal.jsx";
import { CfpModal } from "../components/CfpModal.jsx";
import { Nav } from "../components/Nav.jsx";
import { Partners } from "../components/Partners.jsx";
import { Footer } from "../components/Footer.jsx";

export function Partnership({ onNavigate, lang, setLang }) {
  const text = useText().sponsoring;
  const currentLang = lang ?? "EN";
  const [contactOpen, setContactOpen] = useState(false);
  const [contactOptions, setContactOptions] = useState(null);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  const copy = text;
  const formats = [
    {
      color: COLORS.blue,
      icon: "campaign",
      title: copy.pt1title,
      photo: "/images/partnership/information.webp",
      tagline: copy.pt1tagline,
      bestFor: copy.pt1bestFor,
      contribute: [copy.pt1c1, copy.pt1c2, copy.pt1c3, copy.pt1c4],
      receive: [copy.pt1r1, copy.pt1r2, copy.pt1r3, copy.pt1r4, copy.pt1r5, copy.pt1r6, copy.pt1r7],
      cta: copy.pt1cta,
      message: copy.pt1message,
    },
    {
      color: COLORS.red,
      icon: "groups",
      title: copy.pt2title,
      photo: "/images/partnership/community.webp",
      tagline: copy.pt2tagline,
      bestFor: copy.pt2bestFor,
      contribute: [copy.pt2c1, copy.pt2c2, copy.pt2c3, copy.pt2c4],
      receive: [copy.pt2r1, copy.pt2r2, copy.pt2r3, copy.pt2r4, copy.pt2r5, copy.pt2r7],
      cta: copy.pt2cta,
      message: copy.pt2message,
    },
    {
      color: COLORS.yellow,
      icon: "videocam",
      title: copy.pt3title,
      photo: "/images/partnership/media-interview.webp",
      tagline: copy.pt3tagline,
      bestFor: copy.pt3bestFor,
      contribute: [copy.pt3c1, copy.pt3c2, copy.pt3c3, copy.pt3c4],
      receive: [
        copy.pt3r1,
        copy.pt3r2,
        copy.pt3r3,
        copy.pt3r4,
        copy.pt3r5,
        copy.pt3r6,
        copy.pt3r7,
        copy.pt3r8,
      ],
      cta: copy.pt3cta,
      message: copy.pt3message,
    },
    {
      color: COLORS.green,
      icon: "card_giftcard",
      title: copy.pt4title,
      photo: "/images/partnership/swag.webp?v=4",
      tagline: copy.pt4tagline,
      bestFor: copy.pt4bestFor,
      contribute: [copy.pt4c1, copy.pt4c2, copy.pt4c3, copy.pt4c4],
      receive: [
        copy.pt4r1,
        copy.pt4r2,
        copy.pt4r3,
        copy.pt4r4,
        copy.pt4r5,
        copy.pt4r6,
        copy.pt4r7,
        copy.pt4r8,
      ],
      cta: copy.pt4cta,
      message: copy.pt4message,
    },
    {
      color: "#4f46e5",
      icon: "groups",
      title: copy.pt5title,
      photo: "/images/partnership/team.webp?v=3",
      tagline: copy.pt5tagline,
      bestFor: copy.pt5bestFor,
      contribute: [copy.pt5c1, copy.pt5c2, copy.pt5c3, copy.pt5c4],
      receive: [copy.pt5r1, copy.pt5r2, copy.pt5r3, copy.pt5r4],
      cta: copy.pt5cta,
      message: copy.pt5message,
      isTeam: true,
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
        initialMessage={contactOptions?.initialMessage}
        buttonBackground={contactOptions?.buttonBackground}
        buttonShadowColor={contactOptions?.buttonShadowColor}
      />
      <CfpModal />
      <Nav onNavigate={onNavigate} lang={lang ?? "EN"} setLang={setLang ?? (() => {})} page="sponsoring" />
      <section
        id="partnership-options"
        className="pt-36 pb-10 px-6"
        style={{
          background: COLORS.lightgray,
        }}
      >
        <div className="max-w-5xl mx-auto relative">
          <div className="text-center mb-16">
            <div className="flex justify-center mb-8">
              <span
                className="eyebrow w-fit max-w-full whitespace-nowrap rounded-full"
                style={{
                  "--eb": COLORS.blue,
                }}
              >
                <span>{copy.partnerPill}</span>
                <span
                  style={{
                    opacity: 0.45,
                  }}
                >
                  ·
                </span>
                <span>
                  <span className="sm:hidden">{currentLang === "FR" ? "Sans frais" : "No fee"}</span>
                  <span className="hidden sm:inline">{copy.noFeeLabel}</span>
                </span>
              </span>
            </div>
            <h1
              className="font-black mb-6 leading-tight text-balance partner-headline"
              style={{
                fontSize: "clamp(30px, 5.5vw, 60px)",
                letterSpacing: "-0.03em",
                color: "#1a1a1a",
              }}
            >
              {currentLang === "EN" ? (
                <>
                  <span key="a" className="ph-line">
                    {copy.partnerHeadline}
                  </span>{" "}
                  <span key="b" className="ph-line">
                    {copy.partnerHeadline2}
                  </span>{" "}
                  <span key="c" className="lux-animated ph-line">
                    Become our Information partner.
                  </span>
                </>
              ) : (
                <>
                  {copy.partnerHeadline}
                  {"\xA0"}
                  {copy.partnerHeadline2} <span className="lux-animated">{copy.partnerGradient}</span>
                </>
              )}
            </h1>
            <p
              className="text-base max-w-3xl mx-auto leading-relaxed text-balance"
              style={{
                color: COLORS.darkgray,
              }}
            >
              {copy.partnerDesc}
            </p>
          </div>
          <div className="flex flex-col gap-6">
            {formats.map(
              ({
                color,
                icon,
                title,
                photo,
                tagline,
                bestFor,
                contribute,
                receive,
                footnote,
                cta,
                message,
                isTeam,
              }) => (
                <div
                  key={title}
                  id={isTeam ? "team-participation" : undefined}
                  className="rounded-2xl overflow-hidden"
                  style={{
                    background: isTeam
                      ? "linear-gradient(120deg, #0d1b3e 0%, #1a2a5e 60%, #0d1b3e 100%)"
                      : "#fff",
                    border: isTeam ? "none" : `1.5px solid ${color}28`,
                    boxShadow: isTeam ? `0 8px 40px ${color}30` : "0 4px 24px rgba(0,0,0,0.08)",
                    transition: "box-shadow 0.2s ease",
                  }}
                >
                  {isTeam ? (
                    <div
                      className="h-1 w-full team-strip"
                      style={{
                        background: `linear-gradient(90deg, ${COLORS.blue}, ${COLORS.green}, ${COLORS.yellow}, ${COLORS.red}, ${COLORS.blue}) 0 0 / 300% 100%`,
                      }}
                    />
                  ) : (
                    <div
                      className="h-1 w-full"
                      style={{
                        background: color,
                      }}
                    />
                  )}
                  <div className="flex flex-col md:flex-row">
                    <div
                      className="md:w-64 shrink-0 p-6 md:p-8 flex flex-col gap-5 md:border-r"
                      style={{
                        borderColor: isTeam ? "rgba(255,255,255,0.08)" : `${color}18`,
                      }}
                    >
                      <div className="flex flex-row md:flex-col gap-4">
                        <div
                          className="partner-icon w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                          style={{
                            background: isTeam ? `${color}30` : `${color}12`,
                            "--pi": isTeam ? "#a5b4fc" : color,
                          }}
                        >
                          <span
                            className="material-icons"
                            style={{
                              fontSize: 24,
                              color: isTeam ? "#a5b4fc" : color,
                            }}
                          >
                            {icon}
                          </span>
                        </div>
                        <div>
                          <p
                            className="font-black text-base leading-tight"
                            style={{
                              color: isTeam ? "#fff" : "#1a1a1a",
                            }}
                          >
                            {title}
                          </p>
                          <p
                            className="text-xs font-black tracking-widest mt-1"
                            style={{
                              color: isTeam ? "#a5b4fc" : color,
                            }}
                          >
                            {tagline}
                          </p>
                        </div>
                      </div>
                      <div
                        className="rounded-xl p-4"
                        style={{
                          background: isTeam ? "rgba(255,255,255,0.06)" : `${color}08`,
                          border: isTeam ? "1px solid rgba(255,255,255,0.1)" : `1px solid ${color}18`,
                        }}
                      >
                        <p
                          className="text-xs font-black uppercase tracking-widest mb-2"
                          style={{
                            color: isTeam ? "#a5b4fc" : `${color}90`,
                          }}
                        >
                          {copy.bestForLabel}
                        </p>
                        <p
                          className="text-xs leading-relaxed"
                          style={{
                            color: isTeam ? "rgba(255,255,255,0.6)" : COLORS.darkgray,
                          }}
                        >
                          {bestFor}
                        </p>
                      </div>
                      {photo && (
                        <img
                          src={photo}
                          alt=""
                          width={640}
                          height={400}
                          loading="lazy"
                          decoding="async"
                          className="partner-photo"
                          style={{
                            "--ph-accent": isTeam ? "#a5b4fc" : color,
                          }}
                        />
                      )}
                    </div>
                    <div
                      className="flex-1 p-6 md:p-8 md:border-r"
                      style={{
                        borderColor: isTeam ? "rgba(255,255,255,0.08)" : `${color}18`,
                      }}
                    >
                      <p
                        className="text-xs font-black uppercase tracking-widest mb-5"
                        style={{
                          color: isTeam ? "rgba(255,255,255,0.35)" : "#adb5bd",
                        }}
                      >
                        {copy.contributeHeaderLabel}
                      </p>
                      <ul className="flex flex-col gap-3">
                        {contribute.map((item) => (
                          <li key={item} className="flex items-start gap-3">
                            <span
                              className="mt-2 shrink-0 w-1.5 h-1.5 rounded-full"
                              style={{
                                background: isTeam ? "#a5b4fc" : color,
                              }}
                            />
                            <span
                              className="text-sm leading-snug"
                              style={{
                                color: isTeam ? "rgba(255,255,255,0.75)" : "#5f6368",
                              }}
                            >
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div
                      className="flex-1 p-6 md:p-8 flex flex-col"
                      style={{
                        background: isTeam ? "rgba(255,255,255,0.04)" : `${color}06`,
                      }}
                    >
                      <p
                        className="text-xs font-black uppercase tracking-widest mb-5"
                        style={{
                          color: isTeam ? "#a5b4fc" : color,
                        }}
                      >
                        {copy.receiveHeaderLabel}
                      </p>
                      <ul className="flex flex-col gap-3 flex-1">
                        {receive.map((item) => (
                          <li key={item} className="flex items-start gap-2.5">
                            <svg
                              className="mt-0.5 shrink-0"
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                            >
                              <circle
                                cx="12"
                                cy="12"
                                r="10"
                                fill={isTeam ? "rgba(165,180,252,0.2)" : color}
                              />
                              <path
                                d="M7 12l3.5 3.5L17 8"
                                stroke={isTeam ? "#a5b4fc" : "#fff"}
                                strokeWidth="2.6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                            <span
                              className="text-sm leading-snug font-medium"
                              style={{
                                color: isTeam ? "rgba(255,255,255,0.85)" : "#3c4043",
                              }}
                            >
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                      {footnote && (
                        <p
                          className="text-xs mt-4 leading-relaxed"
                          style={{
                            color: "#adb5bd",
                          }}
                        >
                          {footnote}
                        </p>
                      )}
                      <button
                        onClick={() => {
                          setContactOptions({
                            initialMessage: message,
                            buttonBackground: isTeam
                              ? `linear-gradient(135deg, ${COLORS.blue} 0%, #4f46e5 100%)`
                              : color,
                            buttonShadowColor: isTeam ? COLORS.blue : color,
                          });
                          setContactOpen(true);
                        }}
                        className="mt-6 inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-black text-white w-full justify-center"
                        style={{
                          background: isTeam
                            ? `linear-gradient(135deg, ${COLORS.blue} 0%, #4f46e5 100%)`
                            : color,
                          border: "none",
                          cursor: "pointer",
                          boxShadow: isTeam ? `0 4px 20px ${COLORS.blue}50` : "none",
                          transition: "filter 0.15s ease, transform 0.15s ease",
                        }}
                        onMouseEnter={(event) => {
                          event.currentTarget.style.filter = "brightness(1.12)";
                          event.currentTarget.style.transform = "translateY(-1px)";
                        }}
                        onMouseLeave={(event) => {
                          event.currentTarget.style.filter = "";
                          event.currentTarget.style.transform = "";
                        }}
                      >
                        {cta}
                        <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
                          <path
                            d="M5 12h14M13 6l6 6-6 6"
                            stroke="currentColor"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </button>
                    </div>
                  </div>
                </div>
              ),
            )}
          </div>
        </div>
      </section>
      <section id="custom-partnerships" className="px-6 pt-10 pb-16">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <span
              className="inline-block text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full mb-5"
              style={{
                background: "#e6f4ea",
                color: COLORS.green,
              }}
            >
              {copy.cp_badge}
            </span>
            <h2
              className="font-black mb-2"
              style={{
                fontSize: "clamp(22px, 3vw, 38px)",
                color: "#1a1a1a",
                letterSpacing: "-0.02em",
              }}
            >
              {copy.cp_heading}
            </h2>
            <p
              className="text-base max-w-xl"
              style={{
                color: COLORS.darkgray,
              }}
            >
              {copy.cp_sub}
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: copy.cp1_title,
                desc: copy.cp1_desc,
                icon: "location_city",
                accent: COLORS.blue,
              },
              {
                title: copy.cp2_title,
                desc: copy.cp2_desc,
                icon: "restaurant",
                accent: COLORS.red,
              },
              {
                title: copy.cp3_title,
                desc: copy.cp3_desc,
                icon: "memory",
                accent: COLORS.yellow,
              },
              {
                title: copy.cp4_title,
                desc: copy.cp4_desc,
                icon: "celebration",
                accent: COLORS.green,
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-5 flex flex-col gap-3 top-accent"
                style={{
                  "--top-accent": item.accent,
                  boxShadow: `0 0 0 1.5px ${item.accent}28, 0 2px 8px rgba(0,0,0,0.05)`,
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
                <button
                  type="button"
                  onClick={() => {
                    setContactOptions({
                      initialMessage: copy.cp_msg + item.title,
                      buttonBackground: item.accent,
                      buttonShadowColor: item.accent,
                    });
                    setContactOpen(true);
                  }}
                  className="mt-auto self-start text-sm font-bold cursor-pointer border-0 bg-transparent p-0"
                  style={{
                    color: item.accent,
                  }}
                >
                  {copy.cp_cta + " →"}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section
        className="pt-10 pb-20 px-6"
        style={{
          background: COLORS.lightgray,
        }}
      >
        <div className="max-w-5xl mx-auto flex flex-col gap-16">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                color: COLORS.blue,
                icon: "campaign",
                step: "01",
                word: copy.shareWord,
                desc: copy.shareDesc,
              },
              {
                color: COLORS.red,
                icon: "diversity_3",
                step: "02",
                word: copy.connectWord,
                desc: copy.connectDesc,
              },
              {
                color: COLORS.green,
                icon: "handshake",
                step: "03",
                word: copy.growWord,
                desc: copy.growDesc,
              },
            ].map(({ color, icon, step, word, desc }) => (
              <div
                key={word}
                className="relative rounded-2xl bg-white p-8 flex flex-col gap-4 overflow-hidden"
                style={{
                  boxShadow: `0 2px 16px ${color}10`,
                  border: `1.5px solid ${color}22`,
                }}
              >
                <div
                  className="absolute top-0 left-0 right-0 h-1"
                  style={{
                    background: color,
                  }}
                />
                <div className="flex items-center gap-3">
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                    style={{
                      background: `${color}12`,
                    }}
                  >
                    <span
                      className="material-icons"
                      style={{
                        fontSize: 22,
                        color,
                      }}
                    >
                      {icon}
                    </span>
                  </div>
                  <span
                    className="text-xs font-black"
                    style={{
                      color: `${color}60`,
                    }}
                  >
                    {step}
                  </span>
                </div>
                <div>
                  <p
                    className="font-black text-2xl mb-1"
                    style={{
                      color,
                    }}
                  >
                    {word}
                  </p>
                  <p
                    className="text-sm leading-relaxed"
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
          <div
            style={{
              borderTop: "1px solid #e2e5e9",
            }}
          />
          <div className="text-center">
            <h2
              className="font-black mb-4 leading-tight"
              style={{
                fontSize: "clamp(26px, 3.5vw, 42px)",
                letterSpacing: "-0.02em",
                color: "#1a1a1a",
              }}
            >
              {copy.finalHeadline}
            </h2>
            <p
              className="text-base mb-8 leading-relaxed mx-auto"
              style={{
                color: COLORS.darkgray,
                maxWidth: 560,
              }}
            >
              {copy.finalDesc}
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 mb-4">
              <button
                onClick={() => {
                  setContactOptions(null);
                  setContactOpen(true);
                }}
                className="btn-register w-full sm:w-auto h-14 inline-flex items-center justify-center gap-2 px-8 rounded-full font-bold text-base cursor-pointer border-none"
                style={{
                  whiteSpace: "nowrap",
                }}
              >
                {[
                  copy.finalBtn.replace(/\s*→\s*$/, ""),
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M5 12h14M13 6l6 6-6 6"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>,
                ]}
              </button>
              <a
                href={copy.deckPdfUrl}
                download={copy.deckPdfName}
                className="w-full sm:w-auto h-14 inline-flex items-center justify-center gap-2 px-8 rounded-full font-bold text-base transition-all cursor-pointer"
                style={{
                  background: "#fff",
                  color: "#1a1a1a",
                  border: "1.5px solid #e8eaed",
                  whiteSpace: "nowrap",
                  textDecoration: "none",
                }}
                onMouseEnter={(event) => {
                  event.currentTarget.style.background = "#e8eaed";
                }}
                onMouseLeave={(event) => {
                  event.currentTarget.style.background = "#fff";
                }}
              >
                <svg
                  width="15"
                  height="15"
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
              className="text-sm"
              style={{
                color: "#adb5bd",
              }}
            >
              {copy.finalNote}
            </p>
          </div>
        </div>
      </section>
      <Partners />
      <Footer onNavigate={onNavigate} />
    </div>
  );
}
