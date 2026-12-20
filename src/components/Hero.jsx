import { useLang, useText } from "../lang.js";
import { heroLogo } from "../images.js";
import { COLORS } from "../data/colors.js";
import { Countdown } from "./Countdown.jsx";

export function Hero({ onNavigate }) {
  const text = useText().hero;
  const lang = useLang();
  return (
    <section
      className="relative min-h-screen flex flex-col justify-center"
      style={{
        background: "#fff",
        paddingTop: "5rem",
      }}
    >
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{
          zIndex: 0,
        }}
      >
        <div
          className="float-slow absolute"
          style={{
            left: "max(2%, calc((50% - 310px) / 2 - 61px))",
            top: "15%",
          }}
        >
          {[
            <img
              src="/images/hero-glyphs/braces.svg"
              alt=""
              decoding="async"
              fetchPriority="low"
              width={120}
              height={120}
              className="hero-glyph"
              key="new"
              style={{
                opacity: 1,
              }}
            />,
            <img
              key="old"
              src="/images/hero-glyphs/braces-soft.svg?v=2"
              alt=""
              decoding="async"
              fetchPriority="low"
              width={120}
              height={120}
              className="hero-glyph-old hero-soft-braces"
            />,
          ]}
        </div>
        <div
          className="float-mid absolute"
          style={{
            left: "1%",
            top: "50%",
          }}
        >
          <img
            src="/images/hero-glyphs/hash.svg"
            alt=""
            decoding="async"
            fetchPriority="low"
            width={104}
            height={104}
            className="hero-glyph"
            style={{
              opacity: 1,
            }}
          />
        </div>
        <div
          className="float-slow absolute"
          style={{
            left: "7%",
            top: "76%",
          }}
        >
          <img
            src="/images/hero-glyphs/slashes.svg"
            alt=""
            decoding="async"
            fetchPriority="low"
            width={100}
            height={118}
            className="hero-glyph"
            style={{
              opacity: 1,
            }}
          />
        </div>
        <div
          className="float-mid absolute"
          style={{
            right: "4%",
            top: "10%",
          }}
        >
          {[
            <img
              src="/images/hero-glyphs/half-ring.svg"
              alt=""
              decoding="async"
              fetchPriority="low"
              width={84}
              height={105}
              className="hero-glyph"
              key="new"
              style={{
                opacity: 1,
              }}
            />,
            <img
              key="old"
              src="/images/hero-glyphs/circle-soft.svg"
              alt=""
              decoding="async"
              fetchPriority="low"
              width={96}
              height={96}
              className="hero-glyph-old hero-soft-circle"
            />,
          ]}
        </div>
        <div
          className="float-fast absolute"
          style={{
            right: "3%",
            top: "42%",
          }}
        >
          <img
            src="/images/hero-glyphs/plus.svg"
            alt=""
            decoding="async"
            fetchPriority="low"
            width={72}
            height={72}
            className="hero-glyph"
            style={{
              opacity: 1,
            }}
          />
        </div>
        <div
          className="float-slow absolute"
          style={{
            right: "5%",
            top: "68%",
          }}
        >
          <img
            src="/images/hero-glyphs/quotes.svg"
            alt=""
            decoding="async"
            fetchPriority="low"
            width={104}
            height={66}
            className="hero-glyph"
            style={{
              opacity: 1,
            }}
          />
        </div>
      </div>
      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20 w-full text-center">
        <div className="flex justify-center mb-2">
          <img
            src={heroLogo}
            alt="DevFest"
            width={1240}
            height={184}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            style={{
              width: "clamp(260px, 48vw, 620px)",
              height: "auto",
              maxWidth: "100%",
            }}
          />
        </div>
        <h2
          className="lux-animated font-black mb-8"
          style={{
            fontSize: "clamp(40px, 9vw, 110px)",
            letterSpacing: "-0.03em",
            lineHeight: 1.15,
            paddingBottom: "0.1em",
          }}
        >
          Luxembourg
        </h2>
        <p
          className="text-lg sm:text-xl font-medium mb-4 max-w-xl mx-auto hero-tagline"
          style={{
            color: COLORS.darkgray,
          }}
        >
          {text.tagline.split(" · ").map((item, index) => [
            index ? <span key={"d" + index} className={`ht-dot ht-dot-${index}`} aria-hidden="true" /> : null,
            <span key={"w" + index} className="ht-word">
              {item}
            </span>,
          ])}
        </p>
        <div className="hero-meta flex flex-wrap items-center justify-center gap-3 mb-12">
          <div
            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
            style={{
              background: "#fce8e6",
              color: COLORS.red,
            }}
          >
            <span className="hm-ic" aria-hidden="true">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
            </span>
            March 4, 2027
          </div>
          <div
            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
            style={{
              background: "#e6f4ea",
              color: COLORS.green,
            }}
          >
            <span className="hm-ic" aria-hidden="true">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
            </span>
            Chamber of Commerce
          </div>
          <div
            className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium"
            style={{
              background: "#e8f0fe",
              color: COLORS.blue,
            }}
          >
            <span className="hm-ic" aria-hidden="true">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
              >
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
            </span>
            12:00 — 19:00
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <button
            onClick={() => onNavigate("become-sponsor")}
            className="partner-cta-subtle px-8 py-4 rounded-full font-bold text-base inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            {text.partner}
          </button>
          <a
            href="#tickets"
            className="btn-register inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-base shadow-lg"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
              <path d="M13 5v2M13 17v2M13 11v2" />
            </svg>
            <span>{lang === "FR" ? "Réserver ma place" : "Reserve my place"}</span>
          </a>
        </div>
        <div className="mb-8">
          <p
            className="text-sm font-medium mb-4"
            style={{
              color: COLORS.darkgray,
            }}
          >
            {text.countdownLabel}
          </p>
          <Countdown />
        </div>
        <div className="flex flex-wrap justify-center gap-2">
          {["#DevFestLuxembourg", "#DevFest2027", "#GDGLuxembourg", "#GoogleDeveloper"].map((item) => (
            <span
              key={item}
              className="px-4 py-1.5 rounded-full text-sm font-medium"
              style={{
                background: "rgba(66,133,244,0.08)",
                color: COLORS.blue,
                border: "1.5px solid rgba(66,133,244,0.25)",
              }}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={COLORS.darkgray} strokeWidth="2">
          <path d="M7 10l5 5 5-5" />
        </svg>
      </div>
    </section>
  );
}
