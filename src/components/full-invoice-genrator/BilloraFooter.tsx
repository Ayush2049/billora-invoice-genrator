"use client";

import Link from "next/link";

export default function BilloraFooter() {
  return (
    <footer className="billora-footer">
      <div className="billora-footer-inner">
        <div className="billora-footer-grid">
          {/* BRAND */}
          <div className="footer-col">
            {/* h4 used ONLY for alignment – contains image */}
            <h4 className="footer-brand-heading">
              <img
                src="/billoora-log-6.svg"
                alt="Billoora"
                className="footer-logo"
              />
            </h4>

            <p className="footer-tagline">
              Smart invoice generator to create, preview and download
              professional invoices instantly.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div className="footer-col">
            <h4>Quick Links</h4>
            <Link href="/">Home</Link>
            <Link href="/pricing">Pricing</Link>
            <Link href="/posts">Posts</Link>
            <Link href="/contact">Contact us</Link>
          </div>

          {/* LEGAL */}
          <div className="footer-col">
            <h4>Legal</h4>
            <Link href="/legal/privacy-policy">Privacy Policy</Link>
            <Link href="/legal/terms-and-conditions">Terms & Conditions</Link>
            <Link href="/legal/faq">FAQ</Link>
          </div>

          {/* CONTACT */}
          <div className="footer-col">
            <h4>Contact</h4>
            <p>support@billoora.com</p>
            <p>www.billoora.com</p>
          </div>
        </div>

        {/* FOOTER BOTTOM */}
        <div className="billora-footer-bottom">
          <p>© {new Date().getFullYear()} Billoora. All rights reserved.</p>
          <p className="footer-disclaimer">
            Billoora is a smart invoice generation platform and is not
            affiliated with any government authority.
          </p>
        </div>
      </div>
    </footer>
  );
}
