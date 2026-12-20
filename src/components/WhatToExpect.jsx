import { useText } from "../lang.js";
import { COLORS } from "../data/colors.js";

export function WhatToExpect() {
  const text = useText().expect;
  const cards = [
    {
      image: "/images/devfest-global/technical-content-frame.png",
      width: 464,
      height: 267,
      title: text.technicalTitle,
      desc: text.technicalDesc,
    },
    {
      image: "/images/devfest-global/community-connections-frame.png",
      width: 465,
      height: 268,
      title: text.communityTitle,
      desc: text.communityDesc,
    },
    {
      image: "/images/devfest-global/hands-on-learning-frame.png",
      width: 464,
      height: 267,
      title: text.learningTitle,
      desc: text.learningDesc,
    },
  ];
  return (
    <section
      className="py-20 sm:py-24"
      style={{
        background: "#fff",
      }}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6">
        <div className="mb-12 sm:mb-14">
          <span
            className="inline-block text-xs font-bold px-4 py-1.5 rounded-full mb-5 uppercase tracking-wider"
            style={{
              background: "#e8f0fe",
              color: COLORS.blue,
            }}
          >
            {text.badge}
          </span>
          <h2 className="devfest-section-heading">{text.heading}</h2>
        </div>
        <div className="devfest-expect-grid grid gap-10">
          {cards.map(({ image, width, height, title, desc }) => (
            <article key={title} className="devfest-expect-card">
              <div className="devfest-expect-artwork">
                <img src={image} alt={title} width={width} height={height} loading="lazy" decoding="async" />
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
    </section>
  );
}
