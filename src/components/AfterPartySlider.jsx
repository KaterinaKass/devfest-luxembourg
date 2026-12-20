import { useState, useRef, useEffect } from "react";
import { useText } from "../lang.js";
import { AFTERPARTY_PHOTOS, DECOR_COLORS, DECOR_DROPS } from "../data/afterparty.js";
import { SecretText } from "./SecretText.jsx";

export function AfterPartySlider({ descOverride } = {}) {
  const text = useText().sponsoring;
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef(null);
  const photoCount = AFTERPARTY_PHOTOS.length;
  useEffect(() => {
    const timer = setInterval(() => {
      if (!document.querySelector("[data-gal-hover]")) {
        setCurrent((previous) => (previous + 1) % photoCount);
      }
    }, 3500);
    return () => clearInterval(timer);
  }, [photoCount]);
  const showPrevious = () => setCurrent((previous) => (previous - 1 + photoCount) % photoCount);
  const showNext = () => setCurrent((previous) => (previous + 1) % photoCount);
  const touchHandlers = {
    onTouchStart: (event) => {
      touchStartX.current = event.touches[0].clientX;
    },
    onTouchEnd: (event) => {
      if (touchStartX.current === null) {
        return;
      }
      const distance = event.changedTouches[0].clientX - touchStartX.current;
      if (distance < -40) {
        showNext();
      } else {
        if (distance > 40) {
          showPrevious();
        }
      }
      touchStartX.current = null;
    },
  };
  return (
    <div
      className="relative rounded-3xl p-px overflow-visible"
      style={{
        background: "linear-gradient(135deg, #f472b6, #ec4899, #db2777, #be185d)",
        boxShadow: "0 8px 40px rgba(236,72,153,0.35)",
      }}
    >
      {DECOR_DROPS.map(({ delay, size, ...n }, index) => (
        <div
          key={index}
          className={index % 2 == 0 ? "star-twinkle" : "star-drift"}
          style={{
            position: "absolute",
            zIndex: 20,
            animationDelay: delay,
            fontSize: size,
            color: DECOR_COLORS[index],
            pointerEvents: "none",
            userSelect: "none",
            ...n,
          }}
        >
          ✦
        </div>
      ))}
      <div
        className="cursor-light cursor-light-pink relative rounded-3xl overflow-hidden"
        style={{
          background: "#0a0a14",
        }}
      >
        <div
          className="md:hidden relative overflow-hidden cursor-grab gal-stage gal-stage-fade"
          style={{
            height: 240,
          }}
          {...touchHandlers}
        >
          {AFTERPARTY_PHOTOS.map((item, index) => (
            <img
              key={item}
              src={item}
              alt={`Afterparty ${index + 1}`}
              width={1200}
              height={800}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover"
              style={{
                opacity: index === current ? 1 : 0,
                transition: "opacity 0.18s ease",
              }}
            />
          ))}
          <button
            onClick={showPrevious}
            data-dir="prev"
            aria-label="Previous photo"
            className="gal-arrow absolute left-3 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-8 h-8 rounded-full"
            style={{
              background: "rgba(0,0,0,0.5)",
              border: "none",
              cursor: "pointer",
              fontSize: 18,
              fontWeight: 700,
              color: "#fff",
            }}
          >
            ‹
          </button>
          <button
            onClick={showNext}
            data-dir="next"
            aria-label="Next photo"
            className="gal-arrow absolute right-3 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-8 h-8 rounded-full"
            style={{
              background: "rgba(0,0,0,0.5)",
              border: "none",
              cursor: "pointer",
              fontSize: 18,
              fontWeight: 700,
              color: "#fff",
            }}
          >
            ›
          </button>
        </div>
        <div className="md:hidden px-7 py-9 relative overflow-hidden">
          <div
            className="light-1 absolute pointer-events-none"
            style={{
              width: 200,
              height: 200,
              borderRadius: "50%",
              top: "-60px",
              left: "-40px",
              background: "radial-gradient(circle, rgba(236,72,153,0.45) 0%, transparent 70%)",
            }}
          />
          <div
            className="light-2 absolute pointer-events-none"
            style={{
              width: 160,
              height: 160,
              borderRadius: "50%",
              bottom: "-40px",
              right: "-20px",
              background: "radial-gradient(circle, rgba(99,102,241,0.4) 0%, transparent 70%)",
            }}
          />
          <div
            className="relative z-10 mb-4 w-fit"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              background: "rgba(236,72,153,0.1)",
              border: "1px solid rgba(236,72,153,0.25)",
              borderRadius: 20,
              padding: "5px 14px",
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
                flexShrink: 0,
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
              {text.afterpartyLabel}
            </span>
          </div>
          <p
            className="font-black text-2xl relative z-10 mb-3 leading-tight"
            style={{
              color: "#fff",
              letterSpacing: "-0.02em",
            }}
          >
            {text.afterpartyHeading.split(". ")[0]}.<br />
            <span
              className="pink-neon"
              style={{
                color: "#ffcce8",
              }}
            >
              {text.afterpartyHeading.split(". ")[1]}
            </span>
          </p>
          <p
            className="leading-relaxed relative z-10 text-sm mb-4"
            style={{
              color: "rgba(255,255,255,0.75)",
            }}
          >
            {descOverride ?? text.afterpartyDesc}
          </p>
          <p
            className="relative z-10"
            style={{
              color: "#f9a8d4",
              fontSize: "12px",
            }}
          >
            <SecretText />
          </p>
          <div className="flex gap-1.5 mt-5 relative z-10">
            {AFTERPARTY_PHOTOS.map((item, index) => (
              <button
                key={index}
                className="gal-dot"
                aria-label={`Photo ${index + 1}`}
                onClick={() => setCurrent(index)}
                style={{
                  width: index === current ? 20 : 8,
                  height: 8,
                  borderRadius: 4,
                  background: index === current ? "#f472b6" : "rgba(255,255,255,0.2)",
                  border: "none",
                  padding: 0,
                  cursor: "pointer",
                  transition: "all 0.3s",
                }}
              />
            ))}
          </div>
        </div>
        <div
          className="hidden md:flex"
          style={{
            height: 420,
          }}
        >
          <div
            className="relative flex flex-col justify-center px-14 py-14 overflow-hidden"
            style={{
              flex: "0 0 50%",
            }}
          >
            <div
              className="light-1 absolute pointer-events-none"
              style={{
                width: 320,
                height: 320,
                borderRadius: "50%",
                top: "-80px",
                left: "-80px",
                background: "radial-gradient(circle, rgba(236,72,153,0.5) 0%, transparent 65%)",
              }}
            />
            <div
              className="light-2 absolute pointer-events-none"
              style={{
                width: 260,
                height: 260,
                borderRadius: "50%",
                bottom: "-60px",
                right: "-40px",
                background: "radial-gradient(circle, rgba(99,102,241,0.45) 0%, transparent 65%)",
              }}
            />
            <div
              className="light-3 absolute pointer-events-none"
              style={{
                width: 200,
                height: 200,
                borderRadius: "50%",
                top: "30%",
                left: "40%",
                background: "radial-gradient(circle, rgba(34,197,94,0.3) 0%, transparent 65%)",
              }}
            />
            <div
              className="relative z-10 mb-5 w-fit"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 8,
                background: "rgba(236,72,153,0.1)",
                border: "1px solid rgba(236,72,153,0.25)",
                borderRadius: 20,
                padding: "5px 14px",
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
                  flexShrink: 0,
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
                {text.afterpartyLabel}
              </span>
            </div>
            <p
              className="font-black relative z-10 mb-4"
              style={{
                fontSize: "clamp(28px, 2.8vw, 42px)",
                color: "#fff",
                lineHeight: 1.1,
                letterSpacing: "-0.02em",
              }}
            >
              {text.afterpartyHeading.split(". ")[0]}.<br />
              <span
                className="pink-neon"
                style={{
                  color: "#ffcce8",
                }}
              >
                {text.afterpartyHeading.split(". ")[1]}
              </span>
            </p>
            <p
              className="leading-relaxed relative z-10 mb-5"
              style={{
                fontSize: "clamp(14px, 1.15vw, 17px)",
                color: "rgba(255,255,255,0.92)",
                lineHeight: 1.7,
              }}
            >
              {descOverride ?? text.afterpartyDesc}
            </p>
            <p
              className="relative z-10"
              style={{
                fontSize: "clamp(12px, 0.95vw, 14px)",
                color: "#f472b6",
                fontWeight: 600,
                letterSpacing: "0.01em",
              }}
            >
              <SecretText />
            </p>
            <div className="flex gap-1.5 mt-6 relative z-10">
              {AFTERPARTY_PHOTOS.map((item, index) => (
                <button
                  key={index}
                  className="gal-dot"
                  aria-label={`Photo ${index + 1}`}
                  onClick={() => setCurrent(index)}
                  style={{
                    width: index === current ? 20 : 8,
                    height: 8,
                    borderRadius: 4,
                    background: index === current ? "#f472b6" : "rgba(255,255,255,0.2)",
                    border: "none",
                    padding: 0,
                    cursor: "pointer",
                    transition: "all 0.3s",
                  }}
                />
              ))}
            </div>
          </div>
          <div
            className="relative overflow-hidden cursor-grab gal-stage gal-stage-fade"
            style={{
              flex: "0 0 50%",
            }}
            {...touchHandlers}
          >
            {AFTERPARTY_PHOTOS.map((item, index) => (
              <img
                key={item}
                src={item}
                alt={`Afterparty ${index + 1}`}
                width={1200}
                height={800}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover"
                style={{
                  opacity: index === current ? 1 : 0,
                  transition: "opacity 0.18s ease",
                }}
              />
            ))}
            <button
              onClick={showPrevious}
              data-dir="prev"
              aria-label="Previous photo"
              className="gal-arrow absolute left-3 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-8 h-8 rounded-full"
              style={{
                background: "rgba(0,0,0,0.5)",
                border: "none",
                cursor: "pointer",
                fontSize: 18,
                fontWeight: 700,
                color: "#fff",
              }}
            >
              ‹
            </button>
            <button
              onClick={showNext}
              data-dir="next"
              aria-label="Next photo"
              className="gal-arrow absolute right-3 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-8 h-8 rounded-full"
              style={{
                background: "rgba(0,0,0,0.5)",
                border: "none",
                cursor: "pointer",
                fontSize: 18,
                fontWeight: 700,
                color: "#fff",
              }}
            >
              ›
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
