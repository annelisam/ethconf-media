import { faqs, MEDIA_KIT_URL, PRESS_EMAIL } from "@/lib/content";

function AnswerText({ answer }: { answer: string }) {
  const parts = answer.split(/(media@ethglobal.com|ETHConf Media Kit)/g);
  return (
    <p>
      {parts.map((part, index) => {
        if (part === PRESS_EMAIL) {
          return (
            <a key={index} href={`mailto:${PRESS_EMAIL}`}>
              {part}
            </a>
          );
        }
        if (part === "ETHConf Media Kit") {
          return (
            <a key={index} href={MEDIA_KIT_URL} target="_blank" rel="noopener noreferrer">
              {part}
            </a>
          );
        }
        return part;
      })}
    </p>
  );
}

export function FaqList() {
  return (
    <div className="faq-list">
      {faqs.map((item) => (
        <details key={item.question}>
          <summary>{item.question}</summary>
          <AnswerText answer={item.answer} />
        </details>
      ))}
    </div>
  );
}
