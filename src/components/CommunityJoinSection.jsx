import { COLORS } from "../data/colors.js";

export function CommunityJoinSection() {
  const communities = [
    {
      name: "GDG Luxembourg",
      description: "Explore technologies, share knowledge, and connect with local developers.",
      href: "https://gdg.community.dev/gdg-luxembourg/",
      logo: "/images/communities/gdg-devfest-lockup.svg",
      logoAlt: "Google Developer Groups DevFest mark",
      logoBackground:
        'linear-gradient(rgba(8,18,35,0.18), rgba(8,18,35,0.3)), url("/images/communities/devfest-hero.webp") center 48% / 112% auto',
      logoBorder: "1px solid rgba(26,26,26,0.35)",
      logoBlendMode: "normal",
      logoImageBackground: "#fff",
      logoImagePadding: "5px 12px",
      logoImageBorder: "2px solid #1a1a1a",
      logoImageRadius: 12,
      logoShadow: "0 7px 18px rgba(0,0,0,0.28)",
      accent: COLORS.green,
      ink: COLORS.green,
      logoWidth: 120,
      logoMaxHeight: 64,
      ctaBackground: "linear-gradient(120deg, #34a853 0%, #4bb7c5 50%, #34a853 100%) 0 50% / 300% 100%",
      ctaColor: "#fff",
    },
    {
      name: "Lux Tech Pulse",
      description: "Connect with people, ideas, and opportunities in Luxembourg tech.",
      href: "https://luxtechpulse.com/",
      logo: "/images/communities/lux-tech-pulse.svg",
      logoAlt: "Lux Tech Pulse logo",
      logoBackground: "#0a0506",
      logoBorder: "1px solid rgba(36,92,183,0.45)",
      accent: COLORS.blue,
      ink: COLORS.blue,
      logoWidth: 250,
      logoMaxHeight: 82,
      logoShadow: "0 8px 22px rgba(0,0,0,0.3)",
      ctaBackground: "linear-gradient(120deg, #4285f4 0%, #7e57c2 50%, #4285f4 100%) 0 50% / 300% 100%",
      ctaColor: "#fff",
    },
    {
      name: "Friends of Figma Luxembourg",
      description: "Meet fellow designers, share ideas, and grow together through creativity and design.",
      href: "https://friends.figma.com/luxembourg/",
      logo: "/images/communities/friends-of-figma-light.svg",
      logoAlt: "Friends of Figma logo",
      logoBackground:
        "url(/images/communities/friends-of-figma-bg.webp) center / cover no-repeat, radial-gradient(circle at 20% 0%, rgba(255,107,0,0.98) 0 34%, transparent 35%), radial-gradient(circle at 84% 50%, rgba(255,45,119,0.9) 0 42%, transparent 43%), linear-gradient(180deg, #ff6b00 0%, #ff3d73 45%, #d84fce 72%, #7382ff 100%)",
      logoBorder: "none",
      accent: COLORS.red,
      ink: COLORS.red,
      logoWidth: 190,
      ctaBackground: "linear-gradient(120deg, #ea4335 0%, #ec4899 50%, #ea4335 100%) 0 50% / 300% 100%",
      ctaColor: "#fff",
    },
  ];
  return (
    <section
      className="community-join-section py-20 px-6"
      style={{
        background: COLORS.lightgray,
      }}
      aria-labelledby="community-join-heading"
    >
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <span
            className="inline-block text-xs font-black uppercase tracking-widest px-4 py-1.5 rounded-full mb-5"
            style={{
              background: "#e8f0fe",
              color: COLORS.blue,
            }}
          >
            Community
          </span>
          <h2
            id="community-join-heading"
            className="text-4xl sm:text-5xl font-black mb-4 leading-tight"
            style={{
              color: "#1a1a1a",
              letterSpacing: "-0.02em",
            }}
          >
            Join Our Communities
          </h2>
          <p
            className="text-base sm:text-lg max-w-2xl mx-auto leading-relaxed"
            style={{
              color: COLORS.darkgray,
            }}
          >
            DevFest is just the beginning. Stay connected with Luxembourg's tech and design communities.
          </p>
        </div>
        <div className="community-card-grid grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {communities.map((item, index) => (
            <article
              key={item.name}
              className="community-card rounded-3xl overflow-hidden flex flex-col bg-white"
              style={{
                border: `1.5px solid ${item.accent}30`,
                boxShadow: `0 4px 24px ${item.accent}14`,
              }}
            >
              <div
                className="h-1.5 w-full shrink-0"
                style={{
                  background: item.accent,
                }}
              />
              <div className="p-7 flex flex-col flex-1">
                <div
                  className="community-logo flex items-center justify-center h-24 rounded-2xl mb-6 px-5"
                  style={{
                    height: 96,
                    minHeight: 96,
                    background: item.logoBackground,
                    border: item.logoBorder,
                  }}
                >
                  <img
                    src={item.logo}
                    alt={item.logoAlt}
                    width={item.logoWidth}
                    height={item.logoMaxHeight ?? 64}
                    loading="lazy"
                    decoding="async"
                    style={{
                      display: "block",
                      width: item.logoWidth,
                      maxWidth: "100%",
                      maxHeight: item.logoMaxHeight ?? 64,
                      objectFit: "contain",
                      mixBlendMode: item.logoBlendMode ?? "normal",
                      background: item.logoImageBackground ?? "transparent",
                      padding: item.logoImagePadding ?? 0,
                      border: item.logoImageBorder ?? "none",
                      borderRadius: item.logoImageRadius ?? 0,
                      boxShadow: item.logoShadow ?? "none",
                    }}
                  />
                </div>
                <h3
                  className="font-black text-xl mb-3 leading-tight"
                  style={{
                    color: "#1a1a1a",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {item.name}
                </h3>
                <p
                  className="text-sm leading-relaxed flex-1"
                  style={{
                    color: COLORS.darkgray,
                    marginBottom: 32,
                  }}
                >
                  {item.description}
                </p>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="community-join-cta inline-flex items-center justify-between gap-3 px-4 py-3 rounded-xl text-sm font-black"
                  style={{
                    color: item.ctaColor,
                    background: item.ctaBackground,
                    border: "none",
                    boxShadow: `0 6px 18px ${item.accent}35`,
                  }}
                  aria-label={`Join ${item.name} community (opens in a new tab)`}
                >
                  Join Community
                  <span aria-hidden="true" className="community-join-arrow">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.25"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14" />
                      <path d="m13 6 6 6-6 6" />
                    </svg>
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
