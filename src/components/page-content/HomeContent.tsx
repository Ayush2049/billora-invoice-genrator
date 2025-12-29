export default function HomeContent() {
  return (
    <div className="quick-page">
      <div className="quick-container">
        <h1 className="quick-title">Welcome to Billora</h1>

        <p className="quick-subtitle">
          Billora helps you create, preview, and download professional invoices
          in seconds — fast, clean, and reliable.
        </p>

        <div className="quick-section">
          <h2>Why Billora?</h2>
          <p>
            Built for freelancers, startups, and businesses who want simple,
            accurate invoicing without unnecessary complexity.
          </p>
        </div>

        <div className="quick-grid">
          <div className="quick-card">
            <h3>Fast Invoicing</h3>
            <p>Create invoices instantly with live preview.</p>
          </div>

          <div className="quick-card">
            <h3>PDF Export</h3>
            <p>Download high-quality, print-ready PDFs.</p>
          </div>

          <div className="quick-card">
            <h3>Tax Ready</h3>
            <p>Supports GST and international currencies.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
