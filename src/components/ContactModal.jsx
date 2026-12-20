import { useState, useEffect } from "react";
import { COLORS } from "../data/colors.js";
import { useText } from "../lang.js";

export function ContactModal({
  open,
  onClose,
  initialMessage = "",
  buttonBackground,
  buttonShadowColor = COLORS.blue,
}) {
  const text = useText().sponsoring;
  const [name, setName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);
  useEffect(() => {
    if (open) {
      setMessage(initialMessage);
      setSent(false);
    }
  }, [open, initialMessage]);
  if (!open) {
    return null;
  }
  const onSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`Partnership Inquiry – ${organization || name}`);
    const body = encodeURIComponent(
      `Name: ${name}\nOrganization: ${organization}\nEmail: ${email}\n\n${message}`,
    );
    window.location.href = `mailto:org@devfest.lu?subject=${subject}&body=${body}`;
    setSent(true);
  };
  const inputStyle = {
    width: "100%",
    padding: "12px 14px",
    borderRadius: 12,
    border: "1.5px solid #e8eaed",
    fontSize: 16,
    outline: "none",
    background: "#fafafa",
    color: "#1a1a1a",
    fontFamily: "inherit",
  };
  return (
    <div
      className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center px-0 sm:px-4"
      style={{
        background: "rgba(0,0,0,0.45)",
        backdropFilter: "blur(6px)",
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div
        className="relative w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl overflow-hidden bg-white flex flex-col"
        style={{
          boxShadow: "0 24px 80px rgba(0,0,0,0.22)",
          maxHeight: "96dvh",
        }}
      >
        <div className="flex justify-center pt-3 pb-0 sm:hidden shrink-0">
          <div
            className="w-10 h-1 rounded-full"
            style={{
              background: "#d1d5db",
            }}
          />
        </div>
        <div className="overflow-y-auto flex-1">
          <div className="px-5 sm:px-8 pt-5 pb-3">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <h3
                  className="font-black text-[22px] leading-tight"
                  style={{
                    color: "#1a1a1a",
                    letterSpacing: "-0.02em",
                  }}
                >
                  {text.contactTitle}
                </h3>
                <p
                  className="text-sm mt-1"
                  style={{
                    color: COLORS.darkgray,
                  }}
                >
                  {text.contactDrop}
                </p>
              </div>
              <button
                onClick={onClose}
                aria-label="Close"
                className="form-close shrink-0 w-11 h-11 rounded-full flex items-center justify-center"
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M18 6L6 18M6 6l12 12"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                </svg>
              </button>
            </div>
            {sent ? (
              <div className="text-center py-8">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4"
                  style={{
                    background: `${COLORS.green}15`,
                  }}
                >
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M20 6L9 17l-5-5"
                      stroke={COLORS.green}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                <h3
                  className="font-black text-xl mb-2"
                  style={{
                    color: "#1a1a1a",
                  }}
                >
                  {text.sentTitle}
                </h3>
                <p
                  className="text-sm"
                  style={{
                    color: COLORS.darkgray,
                  }}
                >
                  {text.sentSub}
                </p>
                <button
                  onClick={onClose}
                  className="form-submit-flow mt-6 px-6 py-3 rounded-full text-base font-bold text-white"
                  style={{
                    background: `linear-gradient(120deg, ${buttonShadowColor} 0%, color-mix(in srgb, ${buttonShadowColor} 62%, #fff) 28%, ${buttonShadowColor} 52%, color-mix(in srgb, ${buttonShadowColor} 72%, #000) 78%, ${buttonShadowColor} 100%) 0 50% / 300% 100%`,
                  }}
                >
                  {text.closeBtn ?? "Close"}
                </button>
              </div>
            ) : (
              <form id="contact-partnership-form" onSubmit={onSubmit} className="flex flex-col gap-3">
                <div>
                  <label
                    className="block text-sm font-bold mb-1.5"
                    style={{
                      color: "#3c4043",
                    }}
                  >
                    {text.fieldName}
                    {" *"}
                  </label>
                  <input
                    required
                    style={inputStyle}
                    placeholder={text.phName}
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                  />
                </div>
                <div>
                  <label
                    className="block text-sm font-bold mb-1.5"
                    style={{
                      color: "#3c4043",
                    }}
                  >
                    {text.fieldOrg}
                  </label>
                  <input
                    style={inputStyle}
                    placeholder={text.phOrg}
                    value={organization}
                    onChange={(event) => setOrganization(event.target.value)}
                  />
                </div>
                <div>
                  <label
                    className="block text-sm font-bold mb-1.5"
                    style={{
                      color: "#3c4043",
                    }}
                  >
                    {text.fieldEmail}
                    {" *"}
                  </label>
                  <input
                    required
                    type="email"
                    style={inputStyle}
                    placeholder="you@company.com"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                  />
                </div>
                <div>
                  <label
                    className="block text-sm font-bold mb-1.5"
                    style={{
                      color: "#3c4043",
                    }}
                  >
                    {text.fieldMsg}
                    {" *"}
                  </label>
                  <textarea
                    required
                    rows={3}
                    style={{
                      ...inputStyle,
                      resize: "none",
                    }}
                    placeholder={text.phMsg}
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                  />
                </div>
              </form>
            )}
          </div>
        </div>
        {!sent && (
          <div
            className="px-5 sm:px-8 pt-3 pb-5 shrink-0"
            style={{
              borderTop: "1px solid #f0f0f0",
            }}
          >
            <button
              type="submit"
              form="contact-partnership-form"
              className={`form-submit-flow${buttonBackground ? "" : " btn-register"} w-full h-14 rounded-2xl text-sm sm:text-base font-black text-white transition-all`}
              style={{
                background: `linear-gradient(120deg, ${buttonShadowColor} 0%, color-mix(in srgb, ${buttonShadowColor} 62%, #fff) 28%, ${buttonShadowColor} 52%, color-mix(in srgb, ${buttonShadowColor} 72%, #000) 78%, ${buttonShadowColor} 100%) 0 50% / 300% 100%`,
                boxShadow: `0 4px 16px ${buttonShadowColor}40`,
              }}
              onMouseEnter={(event) => {
                event.currentTarget.style.boxShadow = `0 8px 24px ${buttonShadowColor}50`;
              }}
              onMouseLeave={(event) => {
                event.currentTarget.style.transform = "";
                event.currentTarget.style.boxShadow = `0 4px 16px ${buttonShadowColor}40`;
              }}
            >
              {text.sendBtn}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
