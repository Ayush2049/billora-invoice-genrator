"use client";

export default function Header({ data }: { data: any }) {
  return (
    <div className="header">
      <div className="header-top">
        {/* LEFT: Invoice + Paid */}
        <div className="status">
          <span className="status-invoice">Invoice</span>
          <span className="status-paid">Paid</span>
        </div>

        {/* RIGHT: Logo */}
        {data.logoUrl && (
          <img src={data.logoUrl} className="logo" alt="Company Logo" />
        )}
      </div>

      <div className="header-bottom">
        <div>
          <strong>Invoice No #</strong> {data.invoiceNumber}
        </div>
        <div>Invoice Date {data.invoiceDate}</div>
        <div>Due Date {data.dueDate}</div>
      </div>
    </div>
  );
}
