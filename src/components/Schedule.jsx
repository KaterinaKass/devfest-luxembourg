import { useState } from "react";
import { COLORS } from "../data/colors.js";
import { SCHEDULE } from "../data/schedule.js";

export function Schedule() {
  const [room, setRoom] = useState(() => {
    try {
      const savedRoom = sessionStorage.getItem("df-room");
      return savedRoom === "Cozy Circle" || savedRoom === "Academy" ? savedRoom : "Auditorium";
    } catch (error) {
      return "Auditorium";
    }
  });
  return (
    <section
      id="schedule"
      data-room={room}
      className="agenda-section pt-20 sm:pt-24 pb-10"
      style={{
        background: COLORS.lightgray,
      }}
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-left sm:text-center mb-10">
          <span
            className="inline-block text-sm font-bold px-3 py-1 rounded-full mb-4"
            style={{
              background: "#e6f4ea",
              color: COLORS.green,
            }}
          >
            Schedule
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black mb-3"
            style={{
              color: "#1a1a1a",
              letterSpacing: "-0.02em",
            }}
          >
            {"March "}
            <span
              style={{
                color: COLORS.green,
              }}
            >
              4, 2027
            </span>
          </h2>
          <p
            className="text-sm"
            style={{
              color: COLORS.darkgray,
            }}
          >
            Chamber of Commerce · Luxembourg-Kirchberg
          </p>
        </div>
        <div className="room-tabs md:hidden" role="tablist" aria-label="Rooms" data-active={room}>
          <span className="room-tabs-pill" aria-hidden="true" />
          {[
            ["Auditorium", "Auditorium", "stadium"],
            ["Cozy Circle", "Cozy Circle", "groups"],
            ["Academy", "Academy", "school"],
          ].map(([key, title, price]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={room === key}
              className={"room-tab" + (room === key ? " is-on" : "")}
              data-k={key}
              onClick={() => {
                setRoom(key);
                try {
                  sessionStorage.setItem("df-room", key);
                } catch (error) {}
              }}
            >
              {price ? <span className="material-icons">{price}</span> : null}
              <span>{title}</span>
            </button>
          ))}
        </div>
        <div
          className="agenda-track-head hidden md:grid gap-3 mb-2 sticky top-0 z-10 py-2"
          style={{
            gridTemplateColumns: "72px 1fr 1fr 1fr",
            background: COLORS.lightgray,
          }}
        >
          <div />
          <div
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl"
            style={{
              background: `${COLORS.blue}12`,
              border: `1.5px solid ${COLORS.blue}28`,
            }}
          >
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 partner-icon"
              style={{
                background: `${COLORS.blue}20`,
                "--pi": COLORS.blue,
              }}
            >
              <span
                className="material-icons"
                style={{
                  fontSize: 15,
                  color: COLORS.blue,
                }}
              >
                stadium
              </span>
            </div>
            <div>
              <p
                className="text-xs font-black uppercase tracking-wider leading-none"
                style={{
                  color: COLORS.blue,
                }}
              >
                Grand Auditorium
              </p>
              <p
                className="text-xs mt-0.5"
                style={{
                  color: COLORS.darkgray,
                }}
              >
                Main stage · ~200 seats
              </p>
            </div>
          </div>
          <div
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl"
            style={{
              background: "#9c27b012",
              border: "1.5px solid #9c27b028",
            }}
          >
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 partner-icon"
              style={{
                background: "#9c27b020",
                "--pi": "#9c27b0",
              }}
            >
              <span
                className="material-icons"
                style={{
                  fontSize: 15,
                  color: "#9c27b0",
                }}
              >
                groups
              </span>
            </div>
            <div>
              <p
                className="text-xs font-black uppercase tracking-wider leading-none"
                style={{
                  color: "#9c27b0",
                }}
              >
                Cozy Circle
              </p>
              <p
                className="text-xs mt-0.5"
                style={{
                  color: COLORS.darkgray,
                }}
              >
                Workshop room · ~80 seats
              </p>
            </div>
          </div>
          <div
            className="flex items-center gap-3 px-4 py-2.5 rounded-xl"
            style={{
              background: `${COLORS.green}12`,
              border: `1.5px solid ${COLORS.green}28`,
            }}
          >
            <div
              className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 partner-icon"
              style={{
                background: `${COLORS.green}20`,
                "--pi": COLORS.green,
              }}
            >
              <span
                className="material-icons"
                style={{
                  fontSize: 15,
                  color: COLORS.green,
                }}
              >
                school
              </span>
            </div>
            <div>
              <p
                className="text-xs font-black uppercase tracking-wider leading-none"
                style={{
                  color: COLORS.green,
                }}
              >
                Skills Academy
              </p>
              <p
                className="text-xs mt-0.5"
                style={{
                  color: COLORS.darkgray,
                }}
              >
                Workshops · draft programme
              </p>
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          {SCHEDULE.map((item, index) => {
            if (item.type === "break") {
              return (
                <div key={index} className="flex items-center gap-3">
                  <span
                    className="text-xs font-bold tabular-nums shrink-0 text-right"
                    style={{
                      width: 44,
                      color: COLORS.darkgray,
                    }}
                  >
                    {item.time}
                  </span>
                  <div
                    className="flex-1 flex items-center gap-3 px-4 py-2.5 rounded-xl"
                    style={{
                      background: "#e8eaed",
                      border: "1px solid #dadce0",
                    }}
                  >
                    <span
                      className="material-icons text-base"
                      style={{
                        color: "#80868b",
                      }}
                    >
                      coffee
                    </span>
                    <span
                      className="text-sm font-semibold"
                      style={{
                        color: "#5f6368",
                      }}
                    >
                      {item.title}
                    </span>
                  </div>
                </div>
              );
            }
            if (item.type === "plenary") {
              const isActive = item.badge === "After Party";
              const isActive2 = (
                <div
                  key={index}
                  className="flex items-start gap-3"
                  style={{
                    cursor: isActive ? "pointer" : "default",
                  }}
                >
                  <span
                    className="text-xs font-bold tabular-nums shrink-0 text-right pt-3"
                    style={{
                      width: 44,
                      color: COLORS.darkgray,
                    }}
                  >
                    {item.time}
                  </span>
                  <div
                    className="flex-1 flex items-center justify-between gap-3 px-4 py-3.5 rounded-xl agenda-plenary"
                    style={{
                      background: isActive ? "linear-gradient(135deg, #fdf0fb 0%, #fce4f8 100%)" : "#e8f0fe",
                      border: isActive ? "1.5px solid rgba(249,83,198,0.25)" : `2px solid ${COLORS.blue}40`,
                      boxShadow: isActive
                        ? "inset 5px 0 0 #f953c6, 0 2px 16px rgba(249,83,198,0.12)"
                        : `inset 5px 0 0 ${COLORS.blue}`,
                      transition: isActive ? "transform 0.15s, box-shadow 0.15s" : undefined,
                    }}
                    onMouseEnter={
                      isActive
                        ? (value) => {
                            value.currentTarget.style.transform = "translateY(-1px)";
                            value.currentTarget.style.boxShadow =
                              "inset 5px 0 0 #f953c6, 0 6px 24px rgba(249,83,198,0.22)";
                          }
                        : undefined
                    }
                    onMouseLeave={
                      isActive
                        ? (value) => {
                            value.currentTarget.style.transform = "";
                            value.currentTarget.style.boxShadow =
                              "inset 5px 0 0 #f953c6, 0 2px 16px rgba(249,83,198,0.12)";
                          }
                        : undefined
                    }
                  >
                    <div className="min-w-0">
                      <p
                        className="agenda-session-title font-medium text-sm leading-snug"
                        style={{
                          color: isActive ? "#7b0060" : "#1a1a1a",
                        }}
                      >
                        {item.title}
                      </p>
                      {item.speaker && (
                        <p
                          className="text-xs mt-0.5"
                          style={{
                            color: isActive ? "#b91d73" : COLORS.blue,
                            overflow: "hidden",
                            display: "-webkit-box",
                            WebkitLineClamp: 2,
                            WebkitBoxOrient: "vertical",
                          }}
                        >
                          {item.speaker}
                        </p>
                      )}
                    </div>
                    {item.badge && (
                      <span
                        className="shrink-0 text-xs font-black px-2.5 py-1 rounded-full text-white whitespace-nowrap"
                        style={{
                          background:
                            item.badge === "Closing"
                              ? COLORS.red
                              : item.badge === "Panel"
                                ? COLORS.green
                                : isActive
                                  ? "linear-gradient(135deg, #f953c6, #b91d73)"
                                  : COLORS.blue,
                        }}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                </div>
              );
              return isActive ? (
                <a
                  key={index}
                  href="#afterparty"
                  onClick={(event) => {
                    event.preventDefault();
                    document.getElementById("afterparty")?.scrollIntoView({
                      behavior: "smooth",
                    });
                  }}
                  style={{
                    textDecoration: "none",
                    display: "block",
                  }}
                >
                  {isActive2}
                </a>
              ) : (
                isActive2
              );
            }
            if (item.type === "tracks") {
              const list = [
                {
                  ...item.auditorium,
                  venue: "Auditorium",
                  venueColor: COLORS.blue,
                },
                {
                  ...item.circle,
                  venue: "Cozy Circle",
                  venueColor: "#9c27b0",
                },
                ...[].concat(item.academy || []).map((item2) => ({
                  ...item2,
                  venue: "Academy",
                  venueColor: COLORS.green,
                })),
              ];
              return (
                <div key={index}>
                  <div className="md:hidden flex flex-col gap-2">
                    <span
                      className="text-xs font-bold tabular-nums"
                      style={{
                        color: COLORS.darkgray,
                      }}
                    >
                      {item.time}
                    </span>
                    {list.map((item2, index2) => (
                      <div
                        key={index2}
                        data-room={item2.venue}
                        className="agenda-session-card rounded-xl px-4 py-3.5"
                        style={{
                          background: "#fff",
                          border: "1px solid #e8eaed",
                          boxShadow: `inset 4px 0 0 ${item2.color}`,
                        }}
                      >
                        <p
                          className="text-xs font-bold mb-1"
                          style={{
                            color: item2.venueColor,
                          }}
                        >
                          {item2.venue}
                        </p>
                        <p
                          className="agenda-session-title font-medium text-sm leading-snug mb-1"
                          style={{
                            color: "#1a1a1a",
                          }}
                        >
                          {item2.title}
                        </p>
                        {item2.desc ? <p className="agenda-session-desc">{item2.desc}</p> : null}
                        <p
                          className="text-xs mb-2"
                          style={{
                            color: item2.color,
                          }}
                        >
                          {item2.speaker}
                        </p>
                        <span
                          className="inline-block text-xs font-bold px-2 py-0.5 rounded-full"
                          style={{
                            background: `${item2.color}15`,
                            color: item2.color,
                          }}
                        >
                          {item2.track}
                        </span>
                      </div>
                    ))}
                  </div>
                  <div
                    className="hidden md:grid gap-3 agenda-row-3"
                    style={{
                      gridTemplateColumns: "72px 1fr 1fr 1fr",
                    }}
                  >
                    <span
                      className="text-xs font-bold tabular-nums text-right pt-3.5"
                      style={{
                        color: COLORS.darkgray,
                      }}
                    >
                      {item.time}
                    </span>
                    {list.slice(0, 2).map((item2, index2) => (
                      <div
                        key={index2}
                        className="agenda-session-card rounded-xl px-4 py-3.5"
                        style={{
                          background: "#fff",
                          border: "1px solid #e8eaed",
                          boxShadow: `inset 5px 0 0 ${item2.color}`,
                        }}
                      >
                        <p
                          className="agenda-session-title font-medium text-sm leading-snug mb-1"
                          style={{
                            color: "#1a1a1a",
                          }}
                        >
                          {item2.title}
                        </p>
                        {item2.desc ? <p className="agenda-session-desc">{item2.desc}</p> : null}
                        <p
                          className="text-xs mb-2"
                          style={{
                            color: item2.color,
                          }}
                        >
                          {item2.speaker}
                        </p>
                        <span
                          className="inline-block text-xs font-bold px-2 py-0.5 rounded-full"
                          style={{
                            background: `${item2.color}15`,
                            color: item2.color,
                          }}
                        >
                          {item2.track}
                        </span>
                      </div>
                    ))}
                    <div className="flex flex-col gap-3">
                      {list.slice(2).map((item2, index2) => (
                        <div
                          key={index2}
                          className="agenda-session-card rounded-xl px-4 py-3.5"
                          style={{
                            background: "#fff",
                            border: "1px solid #e8eaed",
                            boxShadow: `inset 5px 0 0 ${item2.color}`,
                          }}
                        >
                          <p
                            className="agenda-session-title font-medium text-sm leading-snug mb-1"
                            style={{
                              color: "#1a1a1a",
                            }}
                          >
                            {item2.title}
                          </p>
                          {item2.desc ? <p className="agenda-session-desc">{item2.desc}</p> : null}
                          <p
                            className="text-xs mb-2"
                            style={{
                              color: item2.color,
                            }}
                          >
                            {item2.speaker}
                          </p>
                          <span
                            className="inline-block text-xs font-bold px-2 py-0.5 rounded-full"
                            style={{
                              background: `${item2.color}15`,
                              color: item2.color,
                            }}
                          >
                            {item2.track}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }
            return null;
          })}
        </div>
      </div>
    </section>
  );
}
