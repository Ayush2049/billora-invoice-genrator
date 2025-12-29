import TwoColumnPage from "@/components/page-content/layouts/TwoColumnPage";
import FAQContent from "@/components/page-content/legal/FAQContent";

import BilloraHeader from "@/components/full-invoice-genrator/BilloraHeader";
import BilloraFooter from "@/components/full-invoice-genrator/BilloraFooter";

import "@/styles/legal-pages.css";

export default function Page() {
  return (
    <>
      <BilloraHeader />

      <TwoColumnPage
        title="Frequently Asked Questions"
        subtitle="Common questions about Billora and invoice generation."
        updatedAt="September 2025"
        nav={[
          { id: "general", label: "General" },
          { id: "invoices", label: "Invoices" },
          { id: "payments", label: "Payments" },
          { id: "support", label: "Support" },
        ]}
      >
        <FAQContent />
      </TwoColumnPage>

      <BilloraFooter />
    </>
  );
}
