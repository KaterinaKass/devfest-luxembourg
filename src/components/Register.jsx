import { useText } from "../lang.js";
import { COLORS } from "../data/colors.js";

export function Register() {
  const text = useText().register;
  return (
    <section
      id="register"
      className="pb-24 px-4 sm:px-6"
      style={{
        background: COLORS.lightgray,
      }}
    >
      <div
        className="max-w-5xl mx-auto px-6 py-14 sm:py-16 text-center rounded-3xl"
        style={{
          background: "#1967d2",
          boxShadow: "0 18px 48px rgba(25,103,210,0.25)",
        }}
      >
        <h2
          className="text-4xl sm:text-5xl font-black mb-4 leading-tight text-white"
          style={{
            letterSpacing: "-0.02em",
          }}
        >
          {text.heading}
        </h2>
        <p
          className="text-base mb-10"
          style={{
            color: "rgba(255,255,255,0.8)",
          }}
        >
          {text.subtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="/agenda.pdf"
            download="devfest-luxembourg-2027-agenda.pdf"
            className="btn-agenda h-14 inline-flex items-center justify-center gap-2 px-8 rounded-full font-bold text-base no-underline"
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="12" y1="11" x2="12" y2="17" />
              <polyline points="9 14 12 17 15 14" />
            </svg>
            <span>{text.agenda}</span>
          </a>
          <a
            href="#tickets"
            className="btn-ticket-cta h-14 inline-flex items-center justify-center gap-2 px-8 rounded-full font-bold text-base"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z" />
              <path d="M13 5v2M13 17v2M13 11v2" />
            </svg>
            <span>{text.ticket}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
