import PageHead from "../components/PageHead";
const faq = [
  [
    "How do I become a seller?",
    "Choose I want to Sell when you register. An admin reviews your account.",
  ],
  [
    "Why is my listing not visible?",
    "New listings appear after admin approval.",
  ],
  [
    "How do I pay?",
    "Use Buy now on a listing and complete the SSLCommerz checkout.",
  ],
  [
    "When do I mark an order delivered?",
    "After the seller ships it and you have received the item.",
  ],
];
export default function Contact() {
  return (
    <>
      <PageHead
        title="Contact us"
        text="Check the common questions, or send a message with the form below."
      />
      <div className="mx-auto max-w-3xl space-y-3 px-4 pt-12">
        {faq.map(([q, a]) => (
          <details
            key={q}
            className="rounded-2xl border border-ink/10 bg-white p-5"
          >
            <summary className="cursor-pointer font-bold">{q}</summary>
            <p className="mt-2 text-ink/60">{a}</p>
          </details>
        ))}
      </div>
    </>
  );
}
