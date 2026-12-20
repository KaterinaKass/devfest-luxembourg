import { useText } from "../lang.js";
import { CfpModal } from "./CfpModal.jsx";
import { COLORS } from "../data/colors.js";

export function CallForPapers() {
  const text = useText().cfp;
  return (
    <section
      className="cursor-light py-24 px-6 relative overflow-hidden"
      style={{
        background: "#0d1117",
      }}
    >
      <div className="cfp-glow cfp-glow-blue" />
      <div className="cfp-glow cfp-glow-green" />
      <div className="cfp-glow cfp-glow-yellow" />
      <div className="cfp-glow cfp-glow-red" />
      <div className="cfp-glow cfp-glow-pink" />
      <div
        className="max-w-5xl mx-auto relative"
        style={{
          zIndex: 1,
        }}
      >
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 text-center lg:text-left">
            <span
              className="cfp-badge inline-block text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-full mb-6"
              style={{
                background: "rgba(66,133,244,0.2)",
                color: "#8ab4f8",
                border: "1px solid rgba(66,133,244,0.3)",
              }}
            >
              {text.badge}
            </span>
            <h2
              className="cfp-heading font-black mb-6"
              style={{
                fontSize: "clamp(42px, 6.2vw, 80px)",
                color: "#fff",
                letterSpacing: "-0.04em",
                lineHeight: 1.02,
              }}
            >
              <span className="lux-animated">{text.heading}</span>
            </h2>
            <p
              className="cfp-sub text-lg leading-relaxed mb-8"
              style={{
                color: "rgba(255,255,255,0.55)",
                maxWidth: 480,
              }}
            >
              {text.p}
            </p>
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center lg:justify-start">
              <button
                onClick={() => {
                  document.getElementById("cfp-modal")?.showModal();
                }}
                className="btn-register inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-base shadow-lg w-full sm:w-auto"
              >
                <span
                  className="material-icons"
                  style={{
                    fontSize: 20,
                  }}
                >
                  mic
                </span>
                {text.apply}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </button>
              <CfpModal />
              <a
                href="#speakers"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold text-base transition-all w-full sm:w-auto cfp-secondary"
                style={{
                  background: "#1e2227",
                  color: "rgba(255,255,255,0.75)",
                  border: "1.5px solid #2e3238",
                }}
                onMouseEnter={(event) => {
                  event.currentTarget.style.background = "#2d3035";
                }}
                onMouseLeave={(event) => {
                  event.currentTarget.style.background = "#1e2227";
                }}
              >
                {text.viewSpeakers}
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
            <p className="cfp-deadline">
              {text.deadline} <strong>{text.deadlineDate}</strong>
            </p>
          </div>
          <div className="flex flex-col gap-4 w-full lg:w-80 shrink-0">
            {[
              {
                icon: "groups",
                color: COLORS.blue,
                title: text.perk1title,
                desc: text.perk1desc,
              },
              {
                icon: "videocam",
                color: COLORS.red,
                title: text.perk2title,
                desc: text.perk2desc,
              },
              {
                icon: "card_travel",
                color: COLORS.green,
                title: text.perk3title,
                desc: text.perk3desc,
              },
              {
                icon: "workspace_premium",
                color: "#fbbc05",
                title: text.perk4title,
                desc: text.perk4desc,
              },
              {
                icon: "emoji_events",
                color: "#f47fb1",
                title: text.perk5title,
                desc: text.perk5desc,
              },
            ].map(({ icon, color, title, desc }) => (
              <div
                key={title}
                className="cfp-perk flex items-start gap-4 px-5 py-4 rounded-2xl"
                style={{
                  background: "#191d23",
                  border: "1px solid #202429",
                }}
              >
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: color + "22",
                    border: `1px solid ${color}44`,
                  }}
                >
                  <span
                    className="material-icons"
                    style={{
                      fontSize: 20,
                      color,
                    }}
                  >
                    {icon}
                  </span>
                </div>
                <div>
                  <p
                    className="font-bold text-sm mb-0.5"
                    style={{
                      color: "#fff",
                    }}
                  >
                    {title}
                  </p>
                  <p
                    className="text-xs leading-relaxed"
                    style={{
                      color: "rgba(255,255,255,0.45)",
                    }}
                  >
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
