export default function FAQContent() {
  return (
    <>
      {/* GENERAL */}
      <section id="general" className="legal-section legal-faq">
        <h2>What is Billora?</h2>
        <p>
          Billora is a smart invoice generator that lets you create, preview,
          and download professional invoices instantly.
        </p>
      </section>

      {/* INVOICES */}
      <section id="invoices" className="legal-section legal-faq">
        <h2>How do I generate an invoice?</h2>
        <p>
          Fill in your business, client, and item details. Billora generates a
          live preview and downloadable PDF automatically.
        </p>
      </section>

      {/* PAYMENTS */}
      <section id="payments" className="legal-section legal-faq">
        <h2>Does Billora store payment information?</h2>
        <p>
          No. Billora does not store card or payment details. Payments are
          handled via trusted third-party providers like Stripe or PayPal.
        </p>
      </section>

      {/* SUPPORT */}
      <section id="support" className="legal-section legal-faq">
        <h2>How can I contact support?</h2>
        <p>
          You can reach us at <strong>support@billoora.com</strong>.
        </p>
      </section>
    </>
  );
}
