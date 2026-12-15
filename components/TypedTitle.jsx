export default function TypedTitle({ text }) {
  return (
    <span className="typed-title">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {Array.from(text, (character, index) => (
          <span key={index} className="contact-letter" style={{ "--type-delay": (index * 55 + 180) + "ms" }}>
            {character}
          </span>
        ))}
      </span>
    </span>
  );
}
