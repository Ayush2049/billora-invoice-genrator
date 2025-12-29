export default function PricingContent() {
  return (
    <div className="quick-page">
      <div className="quick-container">
        <h1 className="quick-title">Pricing</h1>

        <p className="quick-subtitle">
          Simple and transparent pricing. No hidden charges.
        </p>

        <div className="quick-grid">
          <div className="quick-card">
            <h3>Free</h3>
            <p>Create and download invoices with basic features.</p>
          </div>

          <div className="quick-card">
            <h3>Pro</h3>
            <p>Advanced customization, branding, and unlimited downloads.</p>
          </div>

          <div className="quick-card">
            <h3>Enterprise</h3>
            <p>Custom solutions for large teams and businesses.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
