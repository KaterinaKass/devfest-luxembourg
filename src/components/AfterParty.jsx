import { useState, useRef, useEffect } from "react";
import { AFTERPARTY_PHOTOS } from "../data/afterparty.js";
import { ORGANIZERS } from "../data/organizers.js";
import { SPEAKERS } from "../data/speakers.js";

export function AfterParty() {
  const [current, setCurrent] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [dragging, setDragging] = useState(false);
  const photoCount = AFTERPARTY_PHOTOS.length;
  const showPrevious = () => setCurrent((previous) => (previous - 1 + photoCount) % photoCount);
  const showNext = () => setCurrent((previous) => (previous + 1) % photoCount);
  const dragStartX = useRef(null);
  const wasDragged = useRef(false);
  const onPointerDown = (event) => {
    if (event.pointerType !== "touch" && !event.target.closest("button")) {
      dragStartX.current = event.clientX;
      wasDragged.current = false;
      setDragOffset(0);
      setDragging(true);
      event.currentTarget.setPointerCapture(event.pointerId);
    }
  };
  const onPointerMove = (event) => {
    if (event.pointerType === "touch" || dragStartX.current === null) {
      return;
    }
    const distance = event.clientX - dragStartX.current;
    if (Math.abs(distance) > 8) {
      wasDragged.current = true;
    }
    setDragOffset(distance);
  };
  const onPointerUp = (event) => {
    if (event.pointerType === "touch" || dragStartX.current === null) {
      return;
    }
    const distance = event.clientX - dragStartX.current;
    if (Math.abs(distance) > 40) {
      if (distance < 0) {
        showNext();
      } else {
        showPrevious();
      }
    }
    dragStartX.current = null;
    setDragOffset(0);
    setDragging(false);
    wasDragged.current = false;
  };
  const onTouchStart = (event) => {
    dragStartX.current = event.touches[0].clientX;
    wasDragged.current = false;
    setDragOffset(0);
    setDragging(true);
  };
  const onTouchMove = (event) => {
    if (dragStartX.current === null) {
      return;
    }
    const distance = event.touches[0].clientX - dragStartX.current;
    if (Math.abs(distance) > 8) {
      wasDragged.current = true;
    }
    setDragOffset(distance);
  };
  const onTouchEnd = (event) => {
    if (dragStartX.current === null) {
      return;
    }
    const distance = event.changedTouches[0].clientX - dragStartX.current;
    if (Math.abs(distance) > 40) {
      if (distance < 0) {
        showNext();
      } else {
        showPrevious();
      }
    }
    dragStartX.current = null;
    setDragOffset(0);
    setDragging(false);
    wasDragged.current = false;
  };
  const cancelDrag = () => {
    dragStartX.current = null;
    wasDragged.current = false;
    setDragOffset(0);
    setDragging(false);
  };
  useEffect(() => {
    if (dragging) {
      return;
    }
    const timer = setInterval(() => {
      if (!document.querySelector("[data-gal-hover]")) {
        setCurrent((previous) => (previous + 1) % photoCount);
      }
    }, 4800);
    return () => clearInterval(timer);
  }, [photoCount, dragging]);
  const people = [
    {
      src: "/optimized/portrait-ekaterina-144.webp",
      name: ORGANIZERS[1].name,
      pos: "center top",
    },
    {
      src: "/optimized/portrait-luca-144.webp",
      name: SPEAKERS[1].name,
      pos: SPEAKERS[1].objectPosition ?? "center top",
    },
    {
      src: "/optimized/portrait-andrei-144.webp",
      name: ORGANIZERS[3].name,
      pos: "center top",
    },
    {
      src: "/optimized/portrait-alexander-144.webp",
      name: SPEAKERS[3].name,
      pos: SPEAKERS[3].objectPosition ?? "center top",
    },
    {
      src: "/optimized/portrait-daniel-144.webp",
      name: SPEAKERS[4].name,
      pos: SPEAKERS[4].objectPosition ?? "center top",
    },
  ];
  return (
    <section
      id="afterparty"
      className="cursor-light cursor-light-pink"
      style={{
        background: "#080b12",
        overflow: "hidden",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: "15%",
            left: "5%",
            width: 600,
            height: 600,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(236,72,153,0.1) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "5%",
            right: "0%",
            width: 500,
            height: 500,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(66,133,244,0.08) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
      </div>
      <div
        className="max-w-7xl mx-auto px-8 sm:px-10 lg:px-12 relative z-10"
        style={{
          paddingTop: "clamp(96px,12vw,144px)",
          paddingBottom: "clamp(96px,12vw,144px)",
        }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-16 items-center">
          <div className="flex-1 min-w-0">
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(236,72,153,0.1)",
                border: "1px solid rgba(236,72,153,0.25)",
                borderRadius: 20,
                padding: "5px 14px",
                marginBottom: 24,
              }}
            >
              <span
                style={{
                  width: 6,
                  height: 6,
                  borderRadius: "50%",
                  background: "#f472b6",
                  display: "block",
                  boxShadow: "0 0 8px #f472b6",
                }}
              />
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 800,
                  letterSpacing: "0.12em",
                  textTransform: "uppercase",
                  color: "#f472b6",
                }}
              >
                Speakers Night After-Party
              </span>
            </div>
            <h2
              style={{
                fontSize: "clamp(32px,5vw,56px)",
                fontWeight: 900,
                color: "#fff",
                lineHeight: 1.12,
                letterSpacing: "-0.01em",
                marginBottom: 20,
              }}
            >
              Code off.
              <br />
              <span
                className="pink-neon"
                style={{
                  color: "#ffcce8",
                }}
              >
                Party mode on.
              </span>
            </h2>
            <p
              style={{
                fontSize: "clamp(14px,0.95vw,15px)",
                color: "rgba(255,255,255,0.6)",
                lineHeight: 1.7,
                marginBottom: 32,
                maxWidth: 420,
              }}
            >
              The talks are over — the night is just beginning. Join speakers, organizers, and the whole
              DevFest crowd for drinks, music, and the kind of conversations you only have after dark.
            </p>
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 14,
                marginBottom: 36,
              }}
            >
              {[
                {
                  label: "Award ceremony",
                  cls: "party-icon-1",
                  icon: (
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="8" r="6" />
                      <path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11" />
                    </svg>
                  ),
                },
                {
                  label: "Open bar, food & surprises",
                  cls: "party-icon-2",
                  icon: (
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" />
                    </svg>
                  ),
                },
                {
                  label: "Exclusive networking with speakers",
                  cls: "party-icon-3",
                  icon: (
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  ),
                },
                {
                  label: "Live DJ music & light show",
                  cls: "party-icon-4",
                  icon: (
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M9 18V5l12-2v13" />
                      <circle cx="6" cy="18" r="3" />
                      <circle cx="18" cy="16" r="3" />
                    </svg>
                  ),
                },
              ].map(({ label, cls, icon }) => (
                <div
                  key={label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 14,
                  }}
                >
                  <div
                    className={cls}
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 9,
                      background: "linear-gradient(135deg, #f953c6 0%, #b91d73 100%)",
                      border: "none",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      color: "#fff",
                      flexShrink: 0,
                    }}
                  >
                    {icon}
                  </div>
                  <span
                    style={{
                      fontSize: 14,
                      fontWeight: 600,
                      color: "rgba(255,255,255,0.72)",
                    }}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 12,
              }}
            >
              <div
                style={{
                  display: "flex",
                }}
              >
                {people.map((item, index) => (
                  <div
                    key={item.name}
                    title={item.name}
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      border: "2.5px solid #080b12",
                      marginLeft: index > 0 ? -10 : 0,
                      overflow: "hidden",
                      flexShrink: 0,
                      background: "#1a1a2e",
                    }}
                  >
                    <img
                      src={item.src}
                      alt={item.name}
                      width={144}
                      height={144}
                      loading="lazy"
                      decoding="async"
                      style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        objectPosition: item.pos,
                      }}
                    />
                  </div>
                ))}
              </div>
              <div>
                <p
                  style={{
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#fff",
                    lineHeight: 1.3,
                  }}
                >
                  Speakers join the party
                </p>
                <p
                  style={{
                    fontSize: 12,
                    color: "rgba(255,255,255,0.4)",
                    lineHeight: 1.3,
                  }}
                >
                  Included with VIP · add-on available
                </p>
              </div>
            </div>
          </div>
          <div
            data-reveal-surface
            className="w-full"
            style={{
              maxWidth: 680,
            }}
          >
            <div
              className="gal-stage"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={cancelDrag}
              onTouchStart={onTouchStart}
              onTouchMove={onTouchMove}
              onTouchEnd={onTouchEnd}
              onTouchCancel={cancelDrag}
              style={{
                position: "relative",
                borderRadius: 22,
                overflow: "hidden",
                aspectRatio: "4/3",
                marginBottom: 10,
                boxShadow: "0 32px 80px rgba(0,0,0,0.6)",
                cursor: "grab",
                userSelect: "none",
                touchAction: "pan-y",
              }}
            >
              {AFTERPARTY_PHOTOS.map((item, index) => {
                const value = (current - 1 + photoCount) % photoCount;
                const value2 = (current + 1) % photoCount;
                const isActive = index === current ? 0 : index === value ? -1 : index === value2 ? 1 : 2;
                return (
                  <img
                    key={item}
                    src={item}
                    alt=""
                    width={1200}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    draggable={false}
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      opacity: Math.abs(isActive) <= 1 ? 1 : 0,
                      zIndex: isActive === 0 ? 2 : 1,
                      transform: `translateX(calc(${isActive * 100}% + ${dragOffset}px)) scale(1.025)`,
                      transition: dragging
                        ? "none"
                        : "transform 260ms cubic-bezier(0.22,1,0.36,1), opacity 180ms ease",
                      willChange: "transform",
                      pointerEvents: "none",
                    }}
                  />
                );
              })}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  zIndex: 3,
                  background: "linear-gradient(to top, rgba(8,11,18,0.55) 0%, transparent 55%)",
                  pointerEvents: "none",
                }}
              />
              {[
                {
                  dir: "prev",
                  side: "left",
                  fn: showPrevious,
                  path: "M15 18l-6-6 6-6",
                },
                {
                  dir: "next",
                  side: "right",
                  fn: showNext,
                  path: "M9 18l6-6-6-6",
                },
              ].map(({ dir, side, fn, path }) => (
                <button
                  key={dir}
                  className="gal-arrow"
                  data-dir={dir}
                  aria-label={dir === "prev" ? "Previous photo" : "Next photo"}
                  onClick={(event) => {
                    if (wasDragged.current) {
                      event.stopPropagation();
                      return;
                    }
                    fn();
                  }}
                  style={{
                    position: "absolute",
                    [side]: 14,
                    top: "50%",
                    zIndex: 4,
                    transform: "translateY(-50%)",
                    width: 48,
                    height: 48,
                    borderRadius: "50%",
                    background: "rgba(0,0,0,0.4)",
                    border: "1px solid rgba(255,255,255,0.12)",
                    color: "#fff",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backdropFilter: "blur(10px)",
                    transition: "background 0.15s",
                  }}
                  onMouseEnter={(event) => {
                    event.currentTarget.style.background = "rgba(244,114,182,0.45)";
                  }}
                  onMouseLeave={(event) => {
                    event.currentTarget.style.background = "rgba(0,0,0,0.4)";
                  }}
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  >
                    <path d={path} />
                  </svg>
                </button>
              ))}
              <div
                style={{
                  position: "absolute",
                  bottom: 14,
                  right: 14,
                  zIndex: 4,
                  background: "rgba(0,0,0,0.5)",
                  backdropFilter: "blur(8px)",
                  borderRadius: 20,
                  padding: "3px 10px",
                  fontSize: 11,
                  fontWeight: 700,
                  color: "rgba(255,255,255,0.7)",
                }}
              >
                {current + 1}
                {" / "}
                {photoCount}
              </div>
            </div>
            <div
              className="ap-thumbs"
              style={{
                display: "grid",
                gridTemplateColumns: `repeat(${photoCount}, 1fr)`,
                gap: 6,
              }}
            >
              {AFTERPARTY_PHOTOS.map((item, index) => (
                <div
                  key={index}
                  onClick={() => setCurrent(index)}
                  className={index === current ? "is-current" : ""}
                  style={{
                    aspectRatio: "1",
                    borderRadius: 8,
                    overflow: "hidden",
                    cursor: "pointer",
                    transition: "opacity 0.35s ease, box-shadow 0.35s ease, transform 0.35s ease",
                    opacity: index === current ? 1 : 0.35,
                    boxShadow:
                      index === current
                        ? "0 0 0 2px #f953c6, 0 0 14px rgba(249,83,198,0.55), 0 0 30px rgba(249,83,198,0.2)"
                        : "none",
                    transform: index === current ? "scale(1.08)" : "scale(1)",
                  }}
                >
                  <img
                    src={item}
                    alt=""
                    width={1200}
                    height={800}
                    loading="lazy"
                    decoding="async"
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
