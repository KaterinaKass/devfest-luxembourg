import { useLang, useText } from "../lang.js";
import { PARTNERS } from "../data/partners.js";
import { COLORS } from "../data/colors.js";

export function Partners() {
  const text = useText().partners;
  const lang = useLang();
  return (
    <section
      className="py-20 px-6 cursor-light cursor-light-pink partners-trail"
      style={{
        background: "#2a2a2a",
      }}
    >
      <div className="max-w-6xl mx-auto relative z-[1]">
        <div className="mb-12">
          <h2
            className="text-3xl font-black mb-1"
            style={{
              color: "#fff",
              letterSpacing: "-0.01em",
            }}
          >
            {text.heading}
          </h2>
          <p
            className="text-sm"
            style={{
              color: "rgba(255,255,255,0.45)",
            }}
          >
            {text.subtitle}
          </p>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {PARTNERS.map((item, index) => (
            <a
              key={`${item.name}-${item.label}-${index}`}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${item.name} (opens in a new tab)`}
              className="partner-link flex flex-col"
            >
              <div
                className="bg-white rounded-2xl flex items-center justify-center px-6"
                style={{
                  height: 140,
                }}
              >
                <img
                  src={item.logo}
                  alt={item.name}
                  width={600}
                  height={338}
                  loading="lazy"
                  decoding="async"
                  style={{
                    maxHeight:
                      item.name === "Luxembourg - Let's Make It Happen"
                        ? 160
                        : item.name === "House of Startups"
                          ? 120
                          : 90,
                    maxWidth: "95%",
                    objectFit: "contain",
                    transform: item.name === "Luxembourg - Let's Make It Happen" ? "scale(1.12)" : undefined,
                  }}
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                    event.currentTarget.nextElementSibling.style.display = "flex";
                  }}
                />
                <div
                  className="items-center justify-center w-14 h-14 rounded-xl font-black text-xl"
                  style={{
                    display: "none",
                    background: "#f0f0f0",
                    color: COLORS.blue,
                  }}
                >
                  {item.name.charAt(0)}
                </div>
              </div>
              <div className="mt-3 px-1">
                <p
                  className="font-bold text-sm leading-snug mb-0.5"
                  style={{
                    color: "#fff",
                  }}
                >
                  {item.name}
                </p>
                <p
                  className="text-xs font-black uppercase tracking-widest"
                  style={{
                    color: "rgba(255,255,255,0.35)",
                  }}
                >
                  {lang === "FR" ? item.labelFR : item.label}
                </p>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
