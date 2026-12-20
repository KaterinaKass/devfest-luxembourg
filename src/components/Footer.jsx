import { useText } from "../lang.js";
import { LuxembourgLion } from "./LuxembourgLion.jsx";

export function Footer({ onNavigate } = {}) {
  const text = useText().footer;
  const goToSection = (value) => (event) => {
    event.preventDefault();
    const element = document.getElementById(value);
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
      });
    } else {
      if (onNavigate) {
        onNavigate("home");
        setTimeout(
          () =>
            document.getElementById(value)?.scrollIntoView({
              behavior: "smooth",
            }),
          120,
        );
      }
    }
  };
  return (
    <footer
      className="devfest-footer"
      style={{
        background: "#1a1a1a",
        color: "#fff",
      }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 py-14">
        <div className="footer-main-grid grid gap-10 items-start">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <LuxembourgLion size={34} />
              <span className="font-bold text-white">DevFest Luxembourg 2027</span>
            </div>
            <p
              className="text-sm"
              style={{
                color: "#9aa0a6",
              }}
            >
              March 4, 2027
              <br />
              Chamber of Commerce
              <br />
              7, rue Alcide de Gasperi, L-1615 Luxembourg-Kirchberg
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:gap-10 text-sm">
            <div>
              <p
                className="font-bold mb-3 text-xs uppercase tracking-wider"
                style={{
                  color: "#9aa0a6",
                }}
              >
                {text.event}
              </p>
              {[
                {
                  label: text.about,
                  anchor: "about",
                },
                {
                  label: text.speakers,
                  anchor: "speakers",
                },
                {
                  label: text.schedule,
                  anchor: "schedule",
                },
                {
                  label: text.sponsors,
                  anchor: "sponsoring",
                },
                {
                  label: text.becomeSponsor,
                  anchor: "become-sponsor",
                },
              ].map(({ label, anchor }) => (
                <a
                  key={label}
                  href={anchor === "sponsoring" || anchor === "become-sponsor" ? "#" : `#${anchor}`}
                  onClick={
                    anchor === "sponsoring" || anchor === "become-sponsor"
                      ? (value) => {
                          value.preventDefault();
                          onNavigate?.(anchor);
                        }
                      : goToSection(anchor)
                  }
                  className="block mb-2 transition-colors cursor-pointer"
                  style={{
                    color: "rgba(255,255,255,0.7)",
                  }}
                  onMouseEnter={(event) => {
                    event.currentTarget.style.color = "#fff";
                  }}
                  onMouseLeave={(event) => {
                    event.currentTarget.style.color = "rgba(255,255,255,0.7)";
                  }}
                >
                  {label}
                </a>
              ))}
            </div>
            <div>
              <p
                className="font-bold mb-3 text-xs uppercase tracking-wider"
                style={{
                  color: "#9aa0a6",
                }}
              >
                {text.community}
              </p>
              {[
                {
                  label: text.gdg,
                  href: "https://www.linkedin.com/company/devfest-luxembourg",
                  external: true,
                },
                {
                  label: text.wtm,
                  href: "https://www.linkedin.com/company/friends-of-figma-luxembourg",
                  external: true,
                },
                {
                  label: text.ltp,
                  href: "https://www.linkedin.com/company/luxtechpulse",
                  external: true,
                },
                {
                  label: text.coc,
                  href: "#",
                  page: "coc",
                },
                {
                  label: text.contact,
                  href: "mailto:org@devfest.lu",
                },
              ].map(({ label, href, external, page }) => (
                <a
                  key={label}
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  onClick={
                    page
                      ? (value) => {
                          value.preventDefault();
                          onNavigate?.(page);
                        }
                      : undefined
                  }
                  className="block mb-2 transition-colors"
                  style={{
                    color: "rgba(255,255,255,0.7)",
                  }}
                  onMouseEnter={(event) => {
                    event.currentTarget.style.color = "#fff";
                  }}
                  onMouseLeave={(event) => {
                    event.currentTarget.style.color = "rgba(255,255,255,0.7)";
                  }}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <p
              className="font-bold mb-3 text-xs uppercase tracking-wider"
              style={{
                color: "#9aa0a6",
              }}
            >
              {text.follow}
            </p>
            <div className="flex gap-3">
              {[
                {
                  name: "Instagram",
                  href: "https://www.instagram.com/lux_tech_pulse/",
                  icon: (
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" />
                      <circle cx="12" cy="12" r="4" />
                      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                    </svg>
                  ),
                  color: "#E1306C",
                },
                {
                  name: "YouTube",
                  href: "https://www.youtube.com/@LuxTechPulse?app=desktop",
                  icon: (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M23 7s-.3-2-1.2-2.8c-1.1-1.2-2.4-1.2-3-1.3C16.4 2.7 12 2.7 12 2.7s-4.4 0-6.8.2c-.6.1-1.9.1-3 1.3C1.3 5 1 7 1 7S.7 9.1.7 11.2v2c0 2.1.3 4.2.3 4.2s.3 2 1.2 2.8c1.1 1.2 2.6 1.1 3.3 1.2C7.6 21.6 12 21.7 12 21.7s4.4 0 6.8-.3c.6-.1 1.9-.1 3-1.3.9-.8 1.2-2.8 1.2-2.8s.3-2.1.3-4.2v-2C23.3 9.1 23 7 23 7zM9.7 15.5V8.4l6.6 3.6-6.6 3.5z" />
                    </svg>
                  ),
                  color: "#FF0000",
                },
                {
                  name: "LinkedIn",
                  href: "https://www.linkedin.com/company/devfest-luxembourg",
                  icon: (
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                      <rect x="2" y="9" width="4" height="12" />
                      <circle cx="4" cy="4" r="2" />
                    </svg>
                  ),
                  color: "#0A66C2",
                },
              ].map(({ name, href, icon, color }) => (
                <a
                  key={name}
                  href={href}
                  target={href === "#" ? undefined : "_blank"}
                  rel={href === "#" ? undefined : "noopener noreferrer"}
                  aria-label={name}
                  className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold transition-all"
                  style={{
                    background: "rgba(255,255,255,0.08)",
                    color: "rgba(255,255,255,0.7)",
                  }}
                  onMouseEnter={(event) => {
                    event.currentTarget.style.background = color;
                    event.currentTarget.style.color = "#fff";
                  }}
                  onMouseLeave={(event) => {
                    event.currentTarget.style.background = "rgba(255,255,255,0.08)";
                    event.currentTarget.style.color = "rgba(255,255,255,0.7)";
                  }}
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div
          className="mt-10 pt-6 text-center text-xs"
          style={{
            borderTop: "1px solid rgba(255,255,255,0.08)",
            color: "#9aa0a6",
          }}
        >
          <span>{text.copyright}</span>
        </div>
      </div>
    </footer>
  );
}
