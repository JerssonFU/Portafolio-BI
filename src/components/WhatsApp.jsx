export default function WhatsApp({ t }) {
  return (
    <a
      aria-label={t("Contáctame por WhatsApp", "Contact me on WhatsApp")}
      className="wa"
      href="https://wa.me/51938798477"
      target="_blank"
      rel="noopener noreferrer"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M3.6 16.9a9.8 9.8 0 1 1 3.6 3.6L2 22Z" />
        <path
          fill="currentColor"
          stroke="none"
          d="M7.3 6.7q.4-.5 1.4-.4c.5 0 .6.2.8.6l1 2.4c.2.5-.7 1.4-1.1 1.9q1.4 2.6 4.1 3.6l1.2-1.5c.3-.3.6-.2.9-.1l2.3 1.1c.5.3.2 1.6-.1 2.1-1 1.4-2.6 1.7-4.8.8-3.1-1.2-6.5-4.6-6.9-7.5-.2-1.2.3-2.2 1.2-3Z"
        />
      </svg>
      <span>{t("Contáctame", "Contact me")}</span>
    </a>
  );
}
