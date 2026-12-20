import { useState } from "react";
import { useText } from "../lang.js";
import { COLORS } from "../data/colors.js";
import { SPEAKERS } from "../data/speakers.js";
import { AboutCard } from "./AboutCard.jsx";
import { SpeakersSignup } from "./SpeakersSignup.jsx";

export function Speakers() {
  const text = useText().speakers;
  const [showAll, setShowAll] = useState(false);
  const featuredNames = ["Vasilika Klimova", "Daniel Martin", "Ethan Walker", "Claire Dubois"];
  return (
    <section
      id="speakers"
      className="pt-12 sm:pt-24 pb-10"
      style={{
        background: "#fff",
      }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-left sm:text-center mb-14">
          <span
            className="inline-block text-sm font-bold px-3 py-1 rounded-full mb-4"
            style={{
              background: "#fce8e6",
              color: COLORS.red,
            }}
          >
            {text.badge}
          </span>
          <h2
            className="text-4xl sm:text-5xl font-black mb-4"
            style={{
              color: "#1a1a1a",
              letterSpacing: "-0.02em",
            }}
          >
            {text.heading.split(" ").slice(0, -1).join(" ")}{" "}
            <span
              style={{
                color: COLORS.red,
              }}
            >
              {text.heading.split(" ").slice(-1)}
            </span>
          </h2>
          <p
            className="text-base max-w-md sm:mx-auto"
            style={{
              color: COLORS.darkgray,
            }}
          >
            {text.subtitle}
          </p>
        </div>
        <div
          className={
            "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 speakers-grid" + (showAll ? " is-all" : "")
          }
        >
          {SPEAKERS.map((item) => (
            <div
              key={item.name}
              className={"spk-item" + (featuredNames.includes(item.name) ? "" : " spk-extra")}
            >
              <AboutCard s={item} />
            </div>
          ))}
        </div>
        {showAll ? null : (
          <button type="button" className="spk-more-btn partner-cta-subtle" onClick={() => setShowAll(true)}>
            {text.loadMore || "Load more speakers"}
            <span className="material-icons" aria-hidden="true">
              expand_more
            </span>
          </button>
        )}
        <div
          className="cursor-light mt-10 sm:mt-14 rounded-2xl sm:rounded-3xl overflow-hidden"
          style={{
            background: "linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)",
            position: "relative",
          }}
        >
          <div className="ms-glow ms-glow-blue" />
          <div className="ms-glow ms-glow-green" />
          <div className="ms-glow ms-glow-red" />
          <div className="ms-glow ms-glow-yellow" />
          <div className="ms-sheen" />
          <div
            className="px-5 py-7 sm:px-14 sm:py-12 flex flex-col sm:flex-row items-stretch sm:items-center gap-6 sm:gap-8"
            style={{
              position: "relative",
              zIndex: 1,
            }}
          >
            <div className="flex-1 text-left">
              <p
                className="ms-eyebrow text-xs font-black uppercase tracking-widest mb-2"
                style={{
                  color: "rgba(255,255,255,0.6)",
                }}
              >
                {text.moreSoon}
              </p>
              <h3
                className="font-black text-lg sm:text-2xl leading-snug"
                style={{
                  color: "#fff",
                }}
              >
                {text.moreHeading}
              </h3>
              <p
                className="text-sm mt-2 leading-relaxed"
                style={{
                  color: "rgba(255,255,255,0.7)",
                }}
              >
                {text.moreSub}
              </p>
              <div className="ms-avatars" aria-hidden="true">
                <img
                  key="luca"
                  src="/optimized/avatar-luca-120.webp"
                  alt=""
                  width={120}
                  height={120}
                  loading="lazy"
                  decoding="async"
                  className="ms-av"
                  style={{
                    "--i": 0,
                  }}
                />
                <img
                  key="vasilika"
                  src="/optimized/avatar-vasilika-120.webp"
                  alt=""
                  width={120}
                  height={120}
                  loading="lazy"
                  decoding="async"
                  className="ms-av"
                  style={{
                    "--i": 1,
                  }}
                />
                <img
                  key="alexander"
                  src="/optimized/avatar-alexander-120.webp"
                  alt=""
                  width={120}
                  height={120}
                  loading="lazy"
                  decoding="async"
                  className="ms-av"
                  style={{
                    "--i": 2,
                  }}
                />
                <img
                  key="daniel"
                  src="/optimized/avatar-daniel-120.webp"
                  alt=""
                  width={120}
                  height={120}
                  loading="lazy"
                  decoding="async"
                  className="ms-av"
                  style={{
                    "--i": 3,
                  }}
                />
                <img
                  key="ekaterina"
                  src="/optimized/avatar-ekaterina-120.webp"
                  alt=""
                  width={120}
                  height={120}
                  loading="lazy"
                  decoding="async"
                  className="ms-av"
                  style={{
                    "--i": 4,
                  }}
                />
                <img
                  key="ethan"
                  src="/optimized/avatar-ethan-120.webp"
                  alt=""
                  width={120}
                  height={120}
                  loading="lazy"
                  decoding="async"
                  className="ms-av"
                  style={{
                    "--i": 5,
                  }}
                />
                <img
                  key="claire"
                  src="/optimized/avatar-claire-120.webp"
                  alt=""
                  width={120}
                  height={120}
                  loading="lazy"
                  decoding="async"
                  className="ms-av"
                  style={{
                    "--i": 6,
                  }}
                />
                <span
                  key="q0"
                  className="ms-av ms-av-q"
                  style={{
                    "--i": 7,
                  }}
                >
                  ?
                </span>
                <span
                  key="q1"
                  className="ms-av ms-av-q"
                  style={{
                    "--i": 8,
                  }}
                >
                  ?
                </span>
                <span
                  key="q2"
                  className="ms-av ms-av-q"
                  style={{
                    "--i": 9,
                  }}
                >
                  ?
                </span>
                <span
                  key="more"
                  className="ms-av ms-av-more"
                  style={{
                    "--i": 10,
                  }}
                >
                  +22
                </span>
              </div>
            </div>
            <SpeakersSignup />
          </div>
        </div>
      </div>
    </section>
  );
}
