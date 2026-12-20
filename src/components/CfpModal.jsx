import { useState } from "react";
import { useText } from "../lang.js";
import { COLORS } from "../data/colors.js";

export function CfpModal() {
  const text = useText().cfp;
  const [talkFormat, setTalkFormat] = useState("full");
  const [abstractLength, setAbstractLength] = useState(0);
  const closeModal = () => document.getElementById("cfp-modal")?.close();
  const inputStyle = {
    width: "100%",
    background: "rgba(255,255,255,0.05)",
    border: "1.5px solid rgba(255,255,255,0.1)",
    borderRadius: 10,
    color: "#fff",
    fontSize: 14,
    padding: "11px 14px",
    outline: "none",
    transition: "border-color 0.15s, background 0.15s",
    fontFamily: "inherit",
  };
  const labelStyle = {
    display: "block",
    fontSize: 12,
    fontWeight: 600,
    textAlign: "left",
    color: "rgba(255,255,255,0.5)",
    marginBottom: 8,
  };
  const onFieldFocus = (event) => {
    event.currentTarget.style.borderColor = COLORS.blue;
    event.currentTarget.style.background = "rgba(66,133,244,0.08)";
  };
  const onFieldBlur = (event) => {
    event.currentTarget.style.borderColor = "rgba(255,255,255,0.1)";
    event.currentTarget.style.background = "rgba(255,255,255,0.05)";
  };
  return (
    <dialog
      id="cfp-modal"
      className="p-0 backdrop:bg-black/75 cfp-dialog"
      style={{
        maxWidth: 560,
        width: "95vw",
        border: "none",
        borderRadius: 24,
        background: "transparent",
        boxShadow: "0 48px 120px rgba(0,0,0,0.75)",
        maxHeight: "92vh",
        overflowY: "auto",
        position: "fixed",
        top: "50%",
        left: "50%",
        transform: "translate(-50%,-50%)",
        margin: 0,
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closeModal();
        }
      }}
    >
      <div
        style={{
          background: "#0f1117",
          borderRadius: 24,
          overflow: "hidden",
        }}
      >
        <div
          style={{
            padding: "clamp(20px,5vw,28px) clamp(16px,5vw,28px) 0",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 18,
            }}
          >
            <div
              className="cfp-mic"
              aria-hidden="true"
              style={{
                width: 46,
                height: 46,
                borderRadius: 15,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexShrink: 0,
              }}
            >
              <span
                className="material-icons text-white cfp-mic-icon"
                style={{
                  fontSize: 23,
                }}
              >
                mic
              </span>
            </div>
            <div>
              <h3
                style={{
                  fontSize: 18,
                  fontWeight: 900,
                  color: "#fff",
                  letterSpacing: "-0.02em",
                  lineHeight: 1.2,
                }}
              >
                {text.modalTitle}
              </h3>
              <p
                style={{
                  fontSize: 12,
                  color: "rgba(255,255,255,0.35)",
                  marginTop: 3,
                }}
              >
                {text.modalSub}
              </p>
            </div>
          </div>
          <button
            onClick={closeModal}
            aria-label="Close"
            className="cfp-close"
            style={{
              width: 36,
              height: 36,
              borderRadius: "50%",
              outline: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
            }}
          >
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
            >
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div
          style={{
            display: "flex",
            gap: 8,
            padding: "18px clamp(16px,5vw,28px) 0",
            flexWrap: "wrap",
          }}
        >
          {[
            {
              icon: (
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M15 10l4.553-2.069A1 1 0 0 1 21 8.845v6.31a1 1 0 0 1-1.447.894L15 14" />
                  <rect x="2" y="6" width="13" height="12" rx="2" />
                </svg>
              ),
              label: text.perk_recorded,
            },
            {
              icon: (
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 11l19-9-9 19-2-8-8-2z" />
                </svg>
              ),
              label: text.perk_dinner,
            },
          ].map(({ icon, label }) => (
            <div
              key={label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 6,
                fontSize: 12,
                fontWeight: 600,
                color: "rgba(255,255,255,0.55)",
                background: "rgba(255,255,255,0.06)",
                borderRadius: 20,
                padding: "5px 12px",
              }}
            >
              <span
                style={{
                  color: COLORS.blue,
                  display: "flex",
                }}
              >
                {icon}
              </span>
              {label}
            </div>
          ))}
        </div>
        <div
          style={{
            margin: "18px clamp(16px,5vw,28px) 0",
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 14px",
            borderRadius: 10,
            background: "rgba(251,188,5,0.1)",
            border: "1px solid rgba(251,188,5,0.3)",
          }}
        >
          <svg
            width="20"
            height="14"
            viewBox="0 0 60 40"
            style={{
              flexShrink: 0,
              borderRadius: 2,
            }}
          >
            <rect width="60" height="40" fill="#012169" />
            <path d="M0,0 L60,40 M60,0 L0,40" stroke="#fff" strokeWidth="8" />
            <path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" strokeWidth="5" />
            <path d="M30,0 V40 M0,20 H60" stroke="#fff" strokeWidth="13" />
            <path d="M30,0 V40 M0,20 H60" stroke="#C8102E" strokeWidth="8" />
          </svg>
          <span
            className="text-left"
            style={{
              fontSize: 12,
              fontWeight: 700,
              color: "#fbbc05",
              lineHeight: 1.4,
            }}
          >
            {text.engNotice}
          </span>
        </div>
        <div
          style={{
            padding: "16px clamp(16px,5vw,28px) 0",
            display: "flex",
            flexDirection: "column",
            gap: 10,
            textAlign: "left",
          }}
        >
          <div
            className="cfp-grid-2"
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 10,
            }}
          >
            <div>
              <label style={labelStyle}>{text.fieldName}</label>
              <input
                type="text"
                placeholder={text.phName}
                style={inputStyle}
                onFocus={onFieldFocus}
                onBlur={onFieldBlur}
              />
            </div>
            <div>
              <label style={labelStyle}>{text.fieldEmail}</label>
              <input
                type="email"
                placeholder="name@example.com"
                style={inputStyle}
                onFocus={onFieldFocus}
                onBlur={onFieldBlur}
              />
            </div>
          </div>
          <div>
            <label style={labelStyle}>
              {text.fieldLink}{" "}
              <span
                style={{
                  fontSize: 11,
                  color: "rgba(255,255,255,0.2)",
                }}
              >
                {"— "}
                {text.optional}
              </span>
            </label>
            <input
              type="url"
              placeholder="https://linkedin.com/in/your-profile"
              style={inputStyle}
              onFocus={onFieldFocus}
              onBlur={onFieldBlur}
            />
          </div>
          <div>
            <label style={labelStyle}>{text.fieldTitle}</label>
            <input
              type="text"
              placeholder={text.phTitle}
              style={inputStyle}
              onFocus={onFieldFocus}
              onBlur={onFieldBlur}
            />
          </div>
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 8,
              }}
            >
              <label
                style={{
                  ...labelStyle,
                  marginBottom: 0,
                }}
              >
                {text.fieldAbstract}
              </label>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 600,
                  color: abstractLength > 450 ? COLORS.red : "rgba(255,255,255,0.2)",
                }}
              >
                {500 - abstractLength} {text.charsLeft}
              </span>
            </div>
            <textarea
              rows={3}
              placeholder={text.phAbstract}
              maxLength={500}
              onChange={(event) => setAbstractLength(event.target.value.length)}
              onFocus={onFieldFocus}
              onBlur={onFieldBlur}
              style={{
                ...inputStyle,
                resize: "none",
                lineHeight: 1.6,
              }}
            />
          </div>
          <div>
            <label style={labelStyle}>{text.fieldFormat}</label>
            <div
              className="cfp-format-grid"
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(2, minmax(0, 1fr))",
                gap: 8,
              }}
            >
              {[
                {
                  value: "full",
                  label: text.formatFull,
                  sub: "45 min",
                  icon: (
                    <span
                      className="material-icons"
                      style={{
                        fontSize: 16,
                      }}
                    >
                      mic
                    </span>
                  ),
                },
                {
                  value: "lightning",
                  label: text.formatLightning,
                  sub: "15 min",
                  icon: (
                    <svg
                      width="15"
                      height="15"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M13 2L4.5 13.5H12L11 22L19.5 10.5H12L13 2Z" />
                    </svg>
                  ),
                },
              ].map((item) => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setTalkFormat(item.value)}
                  style={{
                    borderRadius: 10,
                    border: `1.5px solid ${talkFormat === item.value ? COLORS.blue : "rgba(255,255,255,0.09)"}`,
                    background: talkFormat === item.value ? "rgba(66,133,244,0.1)" : "rgba(255,255,255,0.03)",
                    cursor: "pointer",
                    padding: "10px 14px",
                    textAlign: "left",
                    transition: "all 0.15s",
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                  }}
                >
                  <span
                    style={{
                      color: talkFormat === item.value ? COLORS.blue : "rgba(255,255,255,0.25)",
                      display: "flex",
                      transition: "color 0.15s",
                    }}
                  >
                    {item.icon}
                  </span>
                  <span
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 1,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: talkFormat === item.value ? "#fff" : "rgba(255,255,255,0.5)",
                      }}
                    >
                      {item.label}
                    </span>
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 600,
                        color: talkFormat === item.value ? COLORS.blue : "rgba(255,255,255,0.2)",
                      }}
                    >
                      {item.sub}
                    </span>
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <label style={labelStyle}>
              {text.fieldPastLink}{" "}
              <span
                style={{
                  fontSize: 11,
                  color: "rgba(255,255,255,0.2)",
                }}
              >
                {"— "}
                {text.optional}
              </span>
            </label>
            <input
              type="url"
              placeholder="https://youtube.com/watch?v=..."
              style={inputStyle}
              onFocus={onFieldFocus}
              onBlur={onFieldBlur}
            />
          </div>
        </div>
        <div
          style={{
            padding: "20px clamp(16px,5vw,28px) clamp(20px,5vw,28px)",
            display: "flex",
            gap: 10,
          }}
        >
          <button
            type="button"
            onClick={closeModal}
            style={{
              flex: 1,
              padding: "13px 0",
              borderRadius: 12,
              background: "rgba(255,255,255,0.05)",
              border: "1.5px solid rgba(255,255,255,0.08)",
              color: "rgba(255,255,255,0.5)",
              fontSize: 13,
              fontWeight: 700,
              cursor: "pointer",
              transition: "all 0.15s",
              fontFamily: "inherit",
            }}
            onMouseEnter={(event) => {
              event.currentTarget.style.background = "rgba(255,255,255,0.09)";
              event.currentTarget.style.color = "#fff";
            }}
            onMouseLeave={(event) => {
              event.currentTarget.style.background = "rgba(255,255,255,0.05)";
              event.currentTarget.style.color = "rgba(255,255,255,0.5)";
            }}
          >
            {text.btnCancel}
          </button>
          <button
            type="button"
            className="btn-register"
            style={{
              flex: 2,
              padding: "13px 0",
              borderRadius: 12,
              fontSize: 13,
              fontWeight: 700,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              gap: 8,
              fontFamily: "inherit",
            }}
          >
            <span
              className="material-icons"
              style={{
                fontSize: 15,
              }}
            >
              send
            </span>
            {text.btnSubmit}
          </button>
        </div>
      </div>
    </dialog>
  );
}
