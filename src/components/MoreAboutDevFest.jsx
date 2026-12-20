import { useState } from "react";

export function MoreAboutDevFest() {
  const [openIndex, setOpenIndex] = useState(0);
  const questions = [
    {
      question: "Is DevFest free to attend?",
      answer:
        "DevFest Luxembourg is a ticketed event. Prices vary by ticket type and sales phase and help cover the venue, catering, and the event experience. Visit the Tickets section to see current availability.",
    },
    {
      question: "Is DevFest only for developers?",
      answer:
        "DevFest is open to everyone. Whether you’re a professional developer, product manager, designer, student, or simply passionate about technology, you’ll find inspiration and community here. Sessions span AI, Cloud, Mobile, Web, and more, with content for different skill levels.",
    },
    {
      question: "When will registration open?",
      answer:
        "Registration for DevFest Luxembourg 2027 opens in January 2027. Some ticket categories can sell out quickly, so we recommend securing your spot early.",
    },
    {
      question: "How was 2026? Watch Recap",
      answer:
        "DevFest 2026 brought developers and builders together around the world under one theme: Developers and Builders in the Agentic Era. Here’s a look at the season.",
      video: "cE_1XoyZSYs",
      start: 56,
    },
  ];
  return (
    <section
      id="more-about-devfest"
      className="devfest-more-section"
      aria-labelledby="more-about-devfest-heading"
    >
      <div className="devfest-more-header">
        <div className="devfest-more-title-row">
          <img
            src="/images/devfest-global/faq-asterisk.webp"
            alt=""
            width={70}
            height={70}
            className="devfest-more-asterisk"
            aria-hidden="true"
          />
          <h2 id="more-about-devfest-heading">More about DevFest</h2>
          <img
            src="/images/devfest-global/faq-asterisk.webp"
            alt=""
            width={70}
            height={70}
            className="devfest-more-asterisk devfest-more-asterisk-right"
            aria-hidden="true"
          />
        </div>
      </div>
      <div className="devfest-more-content">
        <div className="devfest-faq-list">
          {questions.map((item, index) => {
            const isActive = openIndex === index;
            return (
              <article key={item.question} className={`devfest-faq-item ${isActive ? "is-open" : ""}`}>
                <button
                  type="button"
                  onClick={() => setOpenIndex(isActive ? -1 : index)}
                  className="devfest-faq-question"
                  aria-expanded={isActive}
                  aria-controls={`devfest-faq-answer-${index}`}
                >
                  <span>{item.question}</span>
                  <svg
                    width="34"
                    height="34"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="devfest-faq-chevron"
                    aria-hidden="true"
                  >
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
                <div
                  id={`devfest-faq-answer-${index}`}
                  className={`devfest-faq-answer ${isActive ? "is-open" : ""}`}
                  aria-hidden={!isActive}
                >
                  <div>
                    <p>{item.answer}</p>
                    {item.video && isActive ? (
                      <div className="devfest-faq-video">
                        <iframe
                          src={`https://www.youtube-nocookie.com/embed/${item.video}?start=${item.start || 0}&rel=0&modestbranding=1&playsinline=1&cc_load_policy=0&iv_load_policy=3`}
                          title={item.question}
                          loading="lazy"
                          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                          referrerPolicy="strict-origin-when-cross-origin"
                          allowFullScreen
                        />
                      </div>
                    ) : null}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
      <div className="community-join-decoration more-glyphs" aria-hidden="true">
        <img
          key="bottom"
          src="/images/devfest-global/faq-bottom.png"
          alt=""
          width={1082}
          height={66}
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
}
