import { useState } from "react";
import { COLORS } from "../data/colors.js";

export function OrganizerCard({ org }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div className="flex flex-col items-center text-center">
      <div
        className="rounded-full overflow-hidden mb-4 transition-all duration-200"
        style={{
          width: 160,
          height: 160,
          boxShadow: hovered ? "0 8px 24px rgba(0,0,0,0.15)" : "0 2px 8px rgba(0,0,0,0.08)",
          transform: hovered ? "scale(1.04)" : "scale(1)",
        }}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        <img
          src={org.image}
          alt={org.name}
          width={320}
          height={320}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
          style={{
            objectPosition: org.objectPosition || "center",
          }}
        />
      </div>
      <p
        className="font-bold text-base mb-0.5"
        style={{
          color: "#1a1a1a",
        }}
      >
        {org.name}
      </p>
      <p
        className="text-sm mb-0.5"
        style={{
          color: COLORS.darkgray,
        }}
      >
        {org.role}
      </p>
      {org.company && (
        <p
          className="text-sm mb-3"
          style={{
            color: COLORS.darkgray,
          }}
        >
          {org.company}
        </p>
      )}
      {!org.company && <div className="mb-3" />}
      <a
        href={org.profile}
        target="_blank"
        rel="noopener noreferrer"
        className="text-sm font-medium transition-colors"
        style={{
          color: COLORS.blue,
        }}
        onMouseEnter={(event) => {
          event.currentTarget.style.color = "#1557b0";
        }}
        onMouseLeave={(event) => {
          event.currentTarget.style.color = COLORS.blue;
        }}
      >
        View profile
      </a>
    </div>
  );
}
