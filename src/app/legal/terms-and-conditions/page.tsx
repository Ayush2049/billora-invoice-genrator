import TwoColumnPage from "@/components/page-content/layouts/TwoColumnPage";
import TermsContent from "@/components/page-content/legal/TermsContent";
import BilloraHeader from "@/components/full-invoice-genrator/BilloraHeader";
import BilloraFooter from "@/components/full-invoice-genrator/BilloraFooter";
// app/layout.tsx
import "@/styles/legal-pages.css";

export default function Page() {
  return (
    <>
      <BilloraHeader />

      <TwoColumnPage
        title="Terms & Conditions"
        subtitle="Rules and responsibilities for using Billora."
        updatedAt="September 2025"
        nav={[
          { id: "acceptance", label: "Acceptance" },
          { id: "usage", label: "Usage" },
          { id: "accounts", label: "Responsibilities" },
          { id: "termination", label: "Termination" },
          { id: "contact", label: "Contact" },
        ]}
      >
        <TermsContent />
      </TwoColumnPage>

      <BilloraFooter />
    </>
  );
}
