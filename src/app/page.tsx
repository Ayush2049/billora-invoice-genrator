import InvoiceGenrator from "@/components/full-invoice-genrator/InvoiceGenerator";
import BilloraFooter from "@/components/full-invoice-genrator/BilloraFooter";
import BilloraHeader from "@/components/full-invoice-genrator/BilloraHeader";

export default function Page() {
  return (
    <>
      <BilloraHeader />
      <InvoiceGenrator />
      <BilloraFooter />
    </>
  );
}
