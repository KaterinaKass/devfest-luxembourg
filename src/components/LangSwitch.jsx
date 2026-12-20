import { useState } from "react";
import { COLORS } from "../data/colors.js";
import { FlagEN } from "./FlagEN.jsx";
import { FlagFR } from "./FlagFR.jsx";

export function LangSwitch({ lang, setLang, scrolled }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        onClick={() => setOpen((previous) => !previous)}
        className="h-10 flex items-center gap-1.5 px-4 rounded-full text-sm font-semibold transition-all select-none"
        style={{
          color: "#3c4043",
          background: "#fff",
          border: "1.5px solid #dadce0",
          cursor: "pointer",
          boxShadow: "0 2px 8px rgba(60,64,67,0.1)",
        }}
        onMouseEnter={(event) => {
          event.currentTarget.style.background = COLORS.lightgray;
        }}
        onMouseLeave={(event) => {
          event.currentTarget.style.background = "#fff";
        }}
      >
        {lang === "EN" ? <FlagEN /> : <FlagFR />}
        <span>{lang}</span>
        <svg
          width="8"
          height="8"
          viewBox="0 0 10 10"
          fill="none"
          style={{
            transition: "transform 0.2s",
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
          }}
        >
          <path d="M2 3.5L5 6.5L8 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </button>
      {open && (
        <div
          className="absolute right-0 mt-2 rounded-xl overflow-hidden"
          style={{
            background: "#fff",
            border: "1.5px solid #e8eaed",
            boxShadow: "0 4px 16px rgba(0,0,0,0.1)",
            minWidth: 110,
            zIndex: 100,
          }}
        >
          {["EN", "FR"].map((item) => (
            <button
              key={item}
              onClick={() => {
                setLang(item);
                setOpen(false);
              }}
              className="w-full flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-all text-left"
              style={{
                background: lang === item ? COLORS.lightgray : "#fff",
                color: "#1a1a1a",
                fontWeight: lang === item ? 700 : 400,
              }}
              onMouseEnter={(event) => {
                if (lang !== item) {
                  event.currentTarget.style.background = COLORS.lightgray;
                }
              }}
              onMouseLeave={(event) => {
                if (lang !== item) {
                  event.currentTarget.style.background = "#fff";
                }
              }}
            >
              {item === "EN" ? <FlagEN /> : <FlagFR />}
              <span>{item === "EN" ? "English" : "Français"}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
