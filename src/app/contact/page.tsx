import ContactContent from "@/components/page-content/ContactContent";
import BilloraHeader from "@/components/full-invoice-genrator/BilloraHeader";
import BilloraFooter from "@/components/full-invoice-genrator/BilloraFooter";
import "@/styles/quick-links.css";

export default function Page() {
  return (
    <>
      <BilloraHeader />
      <ContactContent />
      <BilloraFooter />
    </>
  );
}
