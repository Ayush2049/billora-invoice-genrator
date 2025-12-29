"use client";

export default function BilloraHeader() {
  return (
    <header className="billora-header">
      <div className="billora-header-inner">
        {/* LEFT: Brand */}
        <div className="billora-brand">
          <img
            src="/billoora-logo.png"
            alt="Billora"
            className="billora-logo"
          />
          <span className="billora-name"></span>
        </div>

        {/* RIGHT: Tagline */}
        <div className="billora-tagline">Smart Invoice Generator</div>
      </div>
    </header>
  );
}
