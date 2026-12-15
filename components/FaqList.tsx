import { faqs } from "@/lib/content";

export function FaqList() {
  return (
    <div className="faq-list">
      {faqs.map((item) => (
        <details key={item.question}>
          <summary>{item.question}</summary>
          <p>
            {item.placeholder ? <span className="placeholder-pill">Placeholder</span> : null}
            {item.placeholder ? <br /> : null}
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  );
}
