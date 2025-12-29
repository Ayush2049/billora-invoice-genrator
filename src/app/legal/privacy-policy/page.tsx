import TwoColumnPage from "@/components/page-content/layouts/TwoColumnPage";
import PrivacyPolicyContent from "@/components/page-content/legal/PrivacyPolicyContent";
import BilloraHeader from "@/components/full-invoice-genrator/BilloraHeader";
import BilloraFooter from "@/components/full-invoice-genrator/BilloraFooter";
// app/layout.tsx
import "@/styles/legal-pages.css";

export default function Page() {
  return (
    <>
      <BilloraHeader />

      <TwoColumnPage
        title="Privacy Policy"
        subtitle="How we collect, use, and protect your information when you use Billora."
        updatedAt="September 2025"
        nav={[
          { id: "introduction", label: "Introduction" },
          { id: "data-collection", label: "Information We Collect" },
          { id: "usage", label: "How We Use Data" },
          { id: "payments", label: "Payments" },
          { id: "storage", label: "Data Storage" },
          { id: "contact", label: "Contact" },
        ]}
      >
        <PrivacyPolicyContent />
      </TwoColumnPage>

      <BilloraFooter />
    </>
  );
}
