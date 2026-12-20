import { useText } from "../lang.js";
import { COLORS } from "../data/colors.js";
import { TICKETS, TICKET_PERKS } from "../data/tickets.js";

export function Tickets() {
  const text = useText().tickets;
  const perkLabels = [text.f1, text.f2, text.f3, text.f4, text.f5, text.f6];
  const badges = [text.badgeEarly ?? text.badgeCurrent, text.badgeCurrent, text.badgeGroup, text.badgeVip];
  return (
    <section
      id="tickets"
      className="py-14 md:py-24"
      style={{
        background: "#fff",
      }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="text-left sm:text-center mb-14">
          <span
            className="inline-block text-xs font-bold px-4 py-1.5 rounded-full mb-5 uppercase tracking-wider"
            style={{
              background: "#fce8e6",
              color: COLORS.red,
            }}
          >
            {text.badge}
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black mb-4 leading-tight"
            style={{
              color: "#1a1a1a",
              letterSpacing: "-0.02em",
            }}
          >
            {text.heading}
          </h2>
          <p
            className="text-base max-w-lg sm:mx-auto"
            style={{
              color: COLORS.darkgray,
              lineHeight: 1.65,
            }}
          >
            {text.subtitle}
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 justify-items-center">
          {TICKETS.map((item, index) => {
            const highlighted = item.highlight;
            return (
              <div
                key={item.name}
                id={highlighted ? "ticket-vip" : undefined}
                className={`relative w-full ticket-wrap ${highlighted ? "ticket-wrap-vip" : ""}`}
              >
                {highlighted && (
                  <>
                    <span
                      className="sparkle-1 absolute select-none pointer-events-none"
                      style={{
                        top: -14,
                        right: 18,
                        fontSize: 18,
                        color: "#f953c6",
                        zIndex: 10,
                      }}
                    >
                      ✦
                    </span>
                    <span
                      className="sparkle-2 absolute select-none pointer-events-none"
                      style={{
                        top: -8,
                        right: -10,
                        fontSize: 12,
                        color: "#ff6fd8",
                        zIndex: 10,
                      }}
                    >
                      ✦
                    </span>
                    <span
                      className="sparkle-3 absolute select-none pointer-events-none"
                      style={{
                        top: -18,
                        left: 24,
                        fontSize: 14,
                        color: "#b91d73",
                        zIndex: 10,
                      }}
                    >
                      ✦
                    </span>
                    <span
                      className="sparkle-4 absolute select-none pointer-events-none"
                      style={{
                        bottom: -12,
                        right: 20,
                        fontSize: 10,
                        color: "#f953c6",
                        zIndex: 10,
                      }}
                    >
                      ✦
                    </span>
                    <span
                      className="sparkle-5 absolute select-none pointer-events-none"
                      style={{
                        bottom: -16,
                        left: 16,
                        fontSize: 16,
                        color: "#ff6fd8",
                        zIndex: 10,
                      }}
                    >
                      ✦
                    </span>
                  </>
                )}
                <div
                  className={`rounded-2xl flex flex-col h-full ticket-card ${highlighted ? "vip-card-border" : ""}`}
                  style={{
                    border: highlighted ? "none" : "1.5px solid #e8eaed",
                    boxShadow: highlighted ? undefined : "0 2px 12px rgba(0,0,0,0.06)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    className={`px-6 pt-7 pb-6 flex flex-col gap-2.5 ticket-head ${highlighted ? "vip-card-header" : ""}`}
                    style={
                      highlighted
                        ? undefined
                        : {
                            background: item.headerBg,
                          }
                    }
                  >
                    <span
                      className="text-xs font-black uppercase tracking-widest"
                      style={{
                        color: "rgba(255,255,255,0.8)",
                      }}
                    >
                      {item.name}
                    </span>
                    <span
                      className="font-black leading-none"
                      style={{
                        color: "#fff",
                        fontSize: 42,
                      }}
                    >
                      {item.price}
                    </span>
                    <span
                      className="self-start text-xs font-semibold px-3 py-1 rounded-full"
                      style={
                        highlighted
                          ? {
                              background: "rgba(255,255,255,0.22)",
                              color: "#fff",
                            }
                          : item.badgeStyle
                      }
                    >
                      {badges[index] ?? item.badge}
                    </span>
                  </div>
                  <div
                    className="flex flex-col flex-1 px-5 py-5 gap-3 ticket-body"
                    style={{
                      background: highlighted ? "#fff8fc" : "#fff",
                    }}
                  >
                    {TICKET_PERKS.map((item2, index2) => {
                      const included = item2.tiers[index];
                      return (
                        <div
                          key={item2.label}
                          className="flex items-start gap-2.5"
                          style={{
                            opacity: included ? 1 : 0.32,
                          }}
                        >
                          <svg
                            width="17"
                            height="17"
                            viewBox="0 0 24 24"
                            fill="none"
                            className="shrink-0 mt-0.5"
                          >
                            {included ? (
                              <>
                                <circle
                                  cx="12"
                                  cy="12"
                                  r="10"
                                  fill={highlighted ? "#f953c6" : item.accentColor}
                                />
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
                                <circle cx="12" cy="12" r="10" fill="#bdc1c6" />
                                <path d="M8 12h8" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
                              </>
                            )}
                          </svg>
                          <span
                            className="text-sm leading-snug"
                            style={{
                              color: included ? "#1a1a1a" : COLORS.darkgray,
                              fontWeight: included ? 500 : 400,
                            }}
                          >
                            {perkLabels[index2] ?? item2.label}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                  <div
                    className="px-5 pb-6 mt-auto"
                    style={{
                      background: highlighted ? "#fff8fc" : "#fff",
                    }}
                  >
                    {highlighted ? (
                      <a
                        href="#register"
                        className="ticket-cta flex w-full items-center justify-center text-center py-3 rounded-xl text-sm font-bold text-white grad-flow"
                        style={{
                          background:
                            "linear-gradient(120deg, #f953c6 0%, #ff6fd8 25%, #b91d73 55%, #f953c6 100%) 0 50% / 300% 100%",
                          boxShadow: "0 4px 16px rgba(249,83,198,0.4)",
                          transition: "transform 0.18s ease, box-shadow 0.18s ease, filter 0.18s ease",
                        }}
                        onMouseEnter={(event) => {
                          const target = event.currentTarget;
                          target.style.transform = "translateY(-3px) scale(1.02)";
                          target.style.boxShadow =
                            "0 10px 32px rgba(249,83,198,0.65), 0 0 0 2px rgba(249,83,198,0.3)";
                          target.style.filter = "brightness(1.12)";
                        }}
                        onMouseLeave={(event) => {
                          const target = event.currentTarget;
                          target.style.transform = "";
                          target.style.boxShadow = "0 4px 16px rgba(249,83,198,0.4)";
                          target.style.filter = "";
                        }}
                      >
                        {text.afterParty}
                      </a>
                    ) : (
                      <a
                        href="#register"
                        className="ticket-cta flex w-full items-center justify-center text-center py-3 rounded-xl text-sm font-bold text-white"
                        style={{
                          background: item.headerBg,
                          transition: "transform 0.18s ease, box-shadow 0.18s ease, filter 0.18s ease",
                        }}
                        onMouseEnter={(event) => {
                          const target = event.currentTarget;
                          target.style.transform = "translateY(-3px) scale(1.02)";
                          target.style.boxShadow = "0 10px 28px rgba(0,0,0,0.28)";
                          target.style.filter = "brightness(1.14) saturate(1.1)";
                        }}
                        onMouseLeave={(event) => {
                          const target = event.currentTarget;
                          target.style.transform = "";
                          target.style.boxShadow = "";
                          target.style.filter = "";
                        }}
                      >
                        {text.getTicket}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
