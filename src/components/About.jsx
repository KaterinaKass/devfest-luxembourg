import { useText } from "../lang.js";
import { COLORS } from "../data/colors.js";

export function About() {
  const text = useText().about;
  const stats = [
    {
      n: "300+",
      label: text.attendees,
      color: COLORS.blue,
    },
    {
      n: "30+",
      label: text.speakers,
      color: COLORS.red,
    },
    {
      n: "3",
      label: text.tracks,
      color: COLORS.green,
    },
  ];
  const cards = [
    {
      title: text.professionalTitle,
      desc: text.professionalDesc,
      image: "/images/devfest-global/audience-developers.svg",
    },
    {
      title: text.aiTitle,
      desc: text.aiDesc,
      image: "/images/devfest-global/audience-ai.svg",
    },
    {
      title: text.enthusiastsTitle,
      desc: text.enthusiastsDesc,
      image: "/images/devfest-global/audience-enthusiasts.svg",
    },
  ];
  return (
    <section
      id="about"
      className="devfest-about py-20 sm:py-24"
      style={{
        background: COLORS.lightgray,
      }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 relative">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div>
            <span
              className="inline-block text-xs font-bold px-4 py-1.5 rounded-full mb-5 uppercase tracking-wider"
              style={{
                background: "#e8f0fe",
                color: COLORS.blue,
              }}
            >
              {text.badge}
            </span>
            <h2 className="devfest-section-heading about-theme">{text.heading}</h2>
            <p className="devfest-section-copy">
              {text.descLead ? <strong className="about-lead">{text.descLead}</strong> : null}
              {text.descLead ? " " : null}
              {text.description}
            </p>
          </div>
          <div className="devfest-stat-grid grid">
            {stats.map(({ n: n2, label, color }) => (
              <div
                key={label}
                className="devfest-stat-card"
                style={{
                  "--stat-accent": color,
                }}
              >
                <span className="devfest-stat-number">{n2}</span>
                <span className="devfest-stat-label">{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 sm:mt-20">
          <div className="audience-heading-grid grid gap-4 items-end mb-8">
            <h2
              className="text-3xl sm:text-4xl font-bold leading-tight"
              style={{
                color: "#202124",
                letterSpacing: "-0.025em",
              }}
            >
              {text.audienceTitle}
            </h2>
            <p className="theme-words" aria-label={(text.themeWords || []).join(" ")}>
              {(text.themeWords || []).map((item, index) => (
                <span key={index} className={`theme-word theme-word-${index + 1}`} aria-hidden="true">
                  {item}
                </span>
              ))}
            </p>
          </div>
          <div className="devfest-expect-grid devfest-audience-grid grid gap-10">
            {cards.map(({ title, desc, image }) => (
              <article key={title} className="devfest-expect-card">
                <div className="devfest-expect-artwork">
                  <img src={image} alt={title} width={464} height={268} loading="lazy" decoding="async" />
                </div>
                <h3
                  className="text-xl font-medium mb-2 leading-tight"
                  style={{
                    color: "#202124",
                  }}
                >
                  {title}
                </h3>
                <p
                  className="text-sm sm:text-base leading-relaxed"
                  style={{
                    color: COLORS.darkgray,
                  }}
                >
                  {desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
