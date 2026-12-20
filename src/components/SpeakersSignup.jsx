import { useState } from "react";
import { useText } from "../lang.js";
import { COLORS } from "../data/colors.js";

export function SpeakersSignup() {
  const text = useText().speakers;
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  return submitted ? (
    <div
      className="w-full sm:w-auto min-h-11 flex items-center justify-center gap-2 px-5 py-2.5 rounded-full"
      style={{
        background: "rgba(52,168,83,0.2)",
        border: "1.5px solid rgba(52,168,83,0.4)",
      }}
    >
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" fill="#34a853" />
        <path
          d="M8 12l3 3 5-5"
          stroke="#fff"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        className="text-sm font-semibold"
        style={{
          color: "#34a853",
        }}
      >
        {text.confirmed}
      </span>
    </div>
  ) : (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (email.trim()) {
          setSubmitted(true);
        }
      }}
      className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto"
    >
      <label htmlFor="speaker-updates-email" className="sr-only">
        {text.placeholder}
      </label>
      <input
        id="speaker-updates-email"
        type="email"
        required
        placeholder={text.placeholder}
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        className="w-full sm:w-52 h-11 px-5 rounded-full text-base sm:text-sm outline-none"
        style={{
          background: "rgba(255,255,255,0.1)",
          border: "1.5px solid rgba(255,255,255,0.18)",
          color: "#fff",
        }}
        onFocus={(event) => {
          event.currentTarget.style.borderColor = COLORS.blue;
          event.currentTarget.style.background = "rgba(255,255,255,0.15)";
        }}
        onBlur={(event) => {
          event.currentTarget.style.borderColor = "rgba(255,255,255,0.18)";
          event.currentTarget.style.background = "rgba(255,255,255,0.1)";
        }}
      />
      <button
        type="submit"
        className="btn-register ms-subscribe w-full sm:w-auto self-stretch sm:self-start h-11 px-5 rounded-full text-sm font-bold whitespace-nowrap inline-flex items-center justify-center gap-2"
        style={{
          color: "#fff",
          border: "none",
          cursor: "pointer",
        }}
      >
        {[
          text.subscribe,
          <svg
            className="ms-arrow"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>,
        ]}
      </button>
    </form>
  );
}
