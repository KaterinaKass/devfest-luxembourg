import { useState } from "react";
import { useText } from "../lang.js";
import { PACKAGES, PACKAGE_FEATURES } from "../data/packages.js";

export function SponsorDeck({ onNavigate }) {
  const [slide, setSlide] = useState(0);
  const text = useText().sponsoring;
  const packages = PACKAGES.map((item) => ({
    ...item,
    perks: item.perkKeys.map((item2) => (item2 ? (text[item2] ?? null) : null)),
  }));
  const slideCount = packages.length;
  return (
    <div
      className="min-h-screen flex flex-col"
      style={{
        background: "#0d1117",
      }}
    >
      <div
        className="flex items-center justify-between px-6 py-4 border-b"
        style={{
          borderColor: "rgba(255,255,255,0.08)",
        }}
      >
        <button
          onClick={() => onNavigate("sponsoring")}
          className="flex items-center gap-2 text-sm font-semibold px-4 py-2 rounded-full transition-all"
          style={{
            background: "rgba(255,255,255,0.08)",
            color: "rgba(255,255,255,0.8)",
            border: "1.5px solid rgba(255,255,255,0.12)",
          }}
          onMouseEnter={(event) => {
            event.currentTarget.style.background = "rgba(255,255,255,0.14)";
          }}
          onMouseLeave={(event) => {
            event.currentTarget.style.background = "rgba(255,255,255,0.08)";
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path
              d="M15 18l-6-6 6-6"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Back to Sponsoring
        </button>
        <div className="flex items-center gap-2">
          {packages.map((item, index) => (
            <button
              key={index}
              onClick={() => setSlide(index)}
              className="rounded-full transition-all"
              style={{
                width: index === slide ? 24 : 8,
                height: 8,
                background: index === slide ? packages[index].color : "rgba(255,255,255,0.25)",
              }}
            />
          ))}
        </div>
        <div
          className="text-sm font-medium"
          style={{
            color: "rgba(255,255,255,0.4)",
          }}
        >
          {slide + 1}
          {" / "}
          {slideCount}
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="w-full max-w-2xl">
          {packages.map(
            (item, index) =>
              index === slide && (
                <div
                  key={item.name}
                  className="rounded-3xl overflow-hidden"
                  style={{
                    boxShadow: `0 0 0 1px ${item.color}40, 0 24px 80px rgba(0,0,0,0.5)`,
                  }}
                >
                  <div
                    className="px-10 pt-10 pb-8"
                    style={{
                      background: item.color,
                    }}
                  >
                    <div className="flex items-end justify-between gap-4 mb-3">
                      <div>
                        <p
                          className="text-sm font-black uppercase tracking-widest mb-1"
                          style={{
                            color: "rgba(255,255,255,0.7)",
                          }}
                        >
                          Sponsorship
                        </p>
                        <h2
                          className="font-black leading-none"
                          style={{
                            fontSize: "clamp(40px,6vw,72px)",
                            color: "#fff",
                            letterSpacing: "-0.03em",
                          }}
                        >
                          {item.name}
                        </h2>
                      </div>
                      <div className="text-right">
                        <p
                          className="font-black leading-none"
                          style={{
                            fontSize: "clamp(28px,4vw,48px)",
                            color: "#fff",
                          }}
                        >
                          {item.price}
                        </p>
                        <p
                          className="text-sm mt-1"
                          style={{
                            color: "rgba(255,255,255,0.7)",
                          }}
                        >
                          {item.name === "Bronze"
                            ? text.slots5
                            : item.name === "Silver"
                              ? text.slots3
                              : text.slots1}
                        </p>
                      </div>
                    </div>
                    {"badge" in item && item.badge && (
                      <span
                        className="inline-block text-xs font-black uppercase tracking-wider px-3 py-1 rounded-full"
                        style={{
                          background: "rgba(255,255,255,0.25)",
                          color: "#fff",
                        }}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <div
                    className="px-10 py-8"
                    style={{
                      background: "#1a1f2e",
                    }}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {item.perks.map((item2, index2) => (
                        <div
                          key={index2}
                          className="flex items-start gap-3"
                          style={{
                            opacity: item2 ? 1 : 0.3,
                          }}
                        >
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 24 24"
                            fill="none"
                            className="shrink-0 mt-0.5"
                          >
                            {item2 ? (
                              <>
                                <circle cx="12" cy="12" r="10" fill={item.color} />
                                <path
                                  d="M8 12l3 3 5-5"
                                  stroke="#fff"
                                  strokeWidth="2.2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </>
                            ) : (
                              <>
                                <circle cx="12" cy="12" r="10" fill="rgba(255,255,255,0.15)" />
                                <path
                                  d="M8 12h8"
                                  stroke="rgba(255,255,255,0.4)"
                                  strokeWidth="2.2"
                                  strokeLinecap="round"
                                />
                              </>
                            )}
                          </svg>
                          <span
                            className="text-sm leading-snug"
                            style={{
                              color: item2 ? "rgba(255,255,255,0.9)" : "rgba(255,255,255,0.35)",
                            }}
                          >
                            {item2 || PACKAGE_FEATURES[index2]}
                          </span>
                        </div>
                      ))}
                    </div>
                    <div className="mt-8 flex gap-3">
                      <a
                        href={`mailto:org@devfest.lu?subject=${encodeURIComponent(`DevFest Luxembourg 2027 – ${item.name} Sponsorship`)}`}
                        className={`pkg-btn${item.name === "Gold" ? " pkg-btn-gold" : ""} flex-1 text-center py-3.5 rounded-2xl text-sm font-black text-white`}
                        style={{
                          background:
                            item.name === "Gold"
                              ? "linear-gradient(135deg, #f0c030 0%, #d4830a 100%)"
                              : item.name === "Silver"
                                ? "linear-gradient(135deg, #9aa0a6 0%, #4a5054 100%)"
                                : "linear-gradient(135deg, #c87941 0%, #6a3a1a 100%)",
                        }}
                      >
                        {item.name === "Bronze"
                          ? text.chooseBronze
                          : item.name === "Silver"
                            ? text.chooseSilver
                            : text.chooseGold}
                        {" →"}
                      </a>
                      <a
                        href="mailto:org@devfest.lu"
                        className="flex items-center gap-2 px-4 py-3.5 rounded-2xl text-sm font-semibold transition-all"
                        style={{
                          background: "rgba(255,255,255,0.08)",
                          color: "rgba(255,255,255,0.7)",
                          border: "1.5px solid rgba(255,255,255,0.12)",
                        }}
                      >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <rect
                            x="2"
                            y="4"
                            width="20"
                            height="16"
                            rx="2"
                            stroke="currentColor"
                            strokeWidth="2"
                          />
                          <path
                            d="M2 7l10 7 10-7"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                          />
                        </svg>
                        Contact us
                      </a>
                    </div>
                  </div>
                </div>
              ),
          )}
        </div>
      </div>
      <div className="flex justify-center gap-4 pb-10">
        <button
          onClick={() => setSlide((previous) => Math.max(0, previous - 1))}
          disabled={slide === 0}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all"
          style={{
            background: "rgba(255,255,255,0.07)",
            color: slide === 0 ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.75)",
            border: "1.5px solid rgba(255,255,255,0.1)",
            cursor: slide === 0 ? "default" : "pointer",
          }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path
              d="M15 18l-6-6 6-6"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Previous
        </button>
        <button
          onClick={() => setSlide((previous) => Math.min(slideCount - 1, previous + 1))}
          disabled={slide === slideCount - 1}
          className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all"
          style={{
            background: "rgba(255,255,255,0.07)",
            color: slide === slideCount - 1 ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.75)",
            border: "1.5px solid rgba(255,255,255,0.1)",
            cursor: slide === slideCount - 1 ? "default" : "pointer",
          }}
        >
          Next
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path
              d="M9 18l6-6-6-6"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
