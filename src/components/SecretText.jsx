import { useText } from "../lang.js";

export function SecretText() {
  const text = useText().sponsoring;
  const words = [text.secret2, text.secret3];
  return (
    <span
      style={{
        display: "inline-flex",
        flexWrap: "wrap",
        gap: "0 0.35em",
      }}
    >
      {words.map((item) => (
        <span key={item}>{item}</span>
      ))}
    </span>
  );
}
