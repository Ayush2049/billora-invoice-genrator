"use client";

import Header from "./Header";
import Billing from "./Billing";
import ItemsTable from "./ItemsTable";
import Totals from "./Totals";
import Payment from "./Payment";
import Terms from "./Terms";
import Footer from "./Footer";

import "@/styles/invoice.css";

export default function InvoicePreview({ data }: { data: any }) {
  return (
    <div className="invoice-preview-page">
      <div className="invoice">
        <Header data={data} />
        <Billing data={data} />
        <ItemsTable items={data.items} />
        <Totals data={data} />
        <Payment data={data} />
        <Terms />
        <Footer />
      </div>
    </div>
  );
}
