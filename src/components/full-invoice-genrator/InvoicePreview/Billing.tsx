"use client";

export default function Billing({ data }: { data: any }) {
  return (
    <div className="billing">
      {/* BILLED BY */}
      <div className="bill-box">
        <div className="title">Billed By</div>
        <div className="name">{data.sellerName}</div>
        <div className="text">{data.sellerAddress}</div>
        <div>GSTIN: {data.sellerGSTIN}</div>
        <div>PAN: {data.sellerPAN}</div>
        <div>Email: {data.sellerEmail}</div>
        <div>Phone: {data.sellerPhone}</div>
      </div>

      {/* BILLED TO */}
      <div className="bill-box">
        <div className="title">Billed To</div>
        <div className="name">{data.buyerName}</div>
        <div className="text">{data.buyerAddress}</div>
        <div>GSTIN: {data.buyerGSTIN}</div>
        <div>PAN: {data.buyerPAN}</div>
        <div>Email: {data.buyerEmail}</div>
        <div>Phone: {data.buyerPhone}</div>
      </div>
    </div>
  );
}
