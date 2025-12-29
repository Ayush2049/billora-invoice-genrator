export default function PrivacyPolicyContent() {
  return (
    <>
      <section id="introduction" className="legal-section">
        <h2>1. Introduction</h2>
        <p>
          Billora is a smart invoice generation platform designed to help
          businesses create, preview, and download professional invoices. This
          Privacy Policy explains how we collect, use, and protect your
          information.
        </p>
      </section>

      <hr />

      <section id="data-collection" className="legal-section">
        <h2>2. Information We Collect</h2>

        <h3>a) Information You Provide</h3>
        <p>
          When using Billora, you may provide business details, client names,
          invoice amounts, tax information, and contact details.
        </p>

        <h3>b) Automatically Collected Data</h3>
        <p>
          We collect device and usage information such as browser type, IP
          address, and usage patterns to improve performance.
        </p>
      </section>

      <hr />

      <section id="usage" className="legal-section">
        <h2>3. How We Use Your Information</h2>
        <ul>
          <li>Generate invoices and PDFs</li>
          <li>Provide customer support</li>
          <li>Improve product performance</li>
          <li>Maintain security</li>
        </ul>
      </section>

      <hr />

      <section id="payments" className="legal-section">
        <h2>4. Payments</h2>
        <p>
          Billora may integrate with third-party payment processors such as
          <strong> Stripe or PayPal</strong>. We do not store card details.
        </p>
      </section>

      <hr />

      <section id="storage" className="legal-section">
        <h2>5. Data Storage</h2>
        <p>
          Data is securely stored in encrypted PostgreSQL databases hosted on
          trusted cloud infrastructure.
        </p>
      </section>

      <hr />

      <section id="contact" className="legal-section">
        <h2>6. Contact Us</h2>
        <p>
          If you have questions, contact us at{" "}
          <strong>support@billoora.com</strong>.
        </p>
      </section>
    </>
  );
}
