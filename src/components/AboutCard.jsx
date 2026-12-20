import { useState } from "react";
import { COLORS } from "../data/colors.js";

export function AboutCard({ s: card }) {
  const [hovered, setHovered] = useState(false);
  return (
    <div
      className="rounded-2xl overflow-hidden transition-all duration-300 cursor-pointer"
      style={{
        background: "#fff",
        boxShadow: hovered ? "0 16px 48px rgba(0,0,0,0.12)" : "0 2px 12px rgba(0,0,0,0.06)",
        transform: hovered ? "translateY(-6px)" : "none",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="relative overflow-hidden"
        style={{
          height: 200,
        }}
      >
        <img
          src={card.image}
          srcSet={card.imageSet}
          sizes="(max-width: 639px) 46vw, (max-width: 1023px) 23vw, 260px"
          alt={card.name}
          width={800}
          height={600}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-500"
          style={{
            transform: hovered ? "scale(1.06)" : "scale(1)",
            objectPosition: card.objectPosition || "center",
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: "linear-gradient(to top, rgba(0,0,0,0.4) 0%, transparent 50%)",
          }}
        />
        <span
          className="absolute top-3 right-3 text-xs font-bold px-2.5 py-1 rounded-full text-white"
          style={{
            background: card.trackColor,
          }}
        >
          {card.track}
        </span>
      </div>
      <div className="p-5">
        <div
          className="font-bold text-base mb-0.5"
          style={{
            color: "#1a1a1a",
          }}
        >
          {card.name}
        </div>
        <div
          className="text-sm font-medium mb-3"
          style={{
            color: card.trackColor,
          }}
        >
          {card.role}
          {card.company ? ` · ${card.company}` : ""}
        </div>
        <p
          className="text-xs leading-relaxed"
          style={{
            color: COLORS.darkgray,
          }}
        >
          {card.talk}
        </p>
      </div>
    </div>
  );
}
