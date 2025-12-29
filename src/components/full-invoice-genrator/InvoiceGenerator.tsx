"use client";

import { useState } from "react";
import CurrencySelector from "@/components/currency/CurrencySelector";

import InvoiceDetails from "@/components/full-invoice-genrator/invoice/InvoiceDetails";
import LogoUpload from "@/components/full-invoice-genrator/invoice/LogoUpload";
import SellerForm from "@/components/full-invoice-genrator/invoice/SellerForm";
import BuyerForm from "@/components/full-invoice-genrator/invoice/BuyerForm";
import ItemsSection from "@/components/full-invoice-genrator/invoice/ItemsSection";
import TotalsSection from "@/components/full-invoice-genrator/invoice/TotalsSection";
import InvoicePreview from "@/components/full-invoice-genrator/InvoicePreview/InvoicePreview";
import BankDetails from "@/components/full-invoice-genrator/invoice/BankDetails";
import PaymentsSection from "@/components/full-invoice-genrator/invoice/PaymentsSection";
import "@/styles/invoice-editor-components.css"; /* Load components first */
import "@/styles/invoice-editor-layout.css"; /* Then load structure */
/* VALIDATION RULES
========================= */
const validators: Record<string, (v: string) => string> = {
  invoiceNumber: (v) => {
    if (!v.trim()) return "Invoice number is required";
    // Check if contains only numbers
    if (!/^\d+$/.test(v))
      return "Only numbers are allowed (e.g., 001, 2024001)";
    return "";
  },
  sellerName: (v) => (v.trim() ? "" : "Seller name is required"),
  buyerName: (v) => (v.trim() ? "" : "Buyer name is required"),
  sellerEmail: (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Invalid email",
  buyerEmail: (v) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Invalid email",
  sellerPhone: (v) => (/^\d{10}$/.test(v) ? "" : "Phone must be 10 digits"),
  buyerPhone: (v) => (/^\d{10}$/.test(v) ? "" : "Phone must be 10 digits"),
};

export default function Page() {
  /* =========================
     FORM STATE
  ========================= */
  const [form, setForm] = useState<any>({
    logoUrl: "",

    invoiceNumber: "",
    invoiceDate: "",
    dueDate: "",

    /* SELLER */
    sellerName: "",
    sellerAddress: "",
    sellerEmail: "",
    sellerPhone: "",
    sellerGSTIN: "",
    sellerPAN: "",

    /* BUYER */
    buyerName: "",
    buyerAddress: "",
    buyerEmail: "",
    buyerPhone: "",
    buyerGSTIN: "",
    buyerPAN: "",

    /* BANK */
    bankName: "",
    bankAccountName: "",
    bankAccountNo: "",
    bankIFSC: "",
    bankQrUrl: "",
    shippingAddress: "",

    items: [
      {
        description: "",
        hsnSac: "",
        gstRate: "", // ✅ Empty string for placeholder
        quantity: "", // ✅ Empty string for placeholder
        rate: "", // ✅ Empty string for placeholder
        amount: 0,
        cgst: 0,
        sgst: 0,
        total: 0,
      },
    ],

    subtotal: 0,
    cgstTotal: 0,
    sgstTotal: 0,
    additionalCharges: 0,
    shippingCharges: 0,
    discount: 0,
    grandTotal: 0,

    payments: [
      {
        date: "",
        mode: "",
        amount: 0,
      },
    ],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  /* =========================
     UPDATE + VALIDATE
  ========================= */
  function update(key: string, value: any) {
    setForm((prev: any) => ({ ...prev, [key]: value }));

    if (validators[key]) {
      setErrors((prev) => ({ ...prev, [key]: validators[key](value) }));
    }
  }

  /* =========================
     LOGO UPLOAD
  ========================= */
  function handleLogo(e: any) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => update("logoUrl", reader.result as string);
    reader.readAsDataURL(file);
  }

  /* =========================
     ITEMS LOGIC
  ========================= */
  function addItem() {
    setForm((prev: any) => ({
      ...prev,
      items: [
        ...prev.items,
        {
          description: "",
          hsnSac: "",
          gstRate: "", // ✅ Empty string for placeholder
          quantity: "", // ✅ Empty string for placeholder
          rate: "", // ✅ Empty string for placeholder
          amount: 0,
          cgst: 0,
          sgst: 0,
          total: 0,
        },
      ],
    }));
  }

  function removeItem(index: number) {
    setForm((prev: any) => {
      if (prev.items.length === 1) return prev;
      const items = prev.items.filter((_: any, i: number) => i !== index);
      return recalcTotals({ ...prev, items });
    });
  }

  function updateItem(index: number, key: string, value: any) {
    setForm((prev: any) => {
      const items = [...prev.items];
      items[index] = { ...items[index], [key]: value };

      const qty = Number(items[index].quantity) || 0;
      const rate = Number(items[index].rate) || 0;
      const gst = Number(items[index].gstRate) || 0;

      const amount = qty * rate;
      const gstAmount = (amount * gst) / 100;
      const halfGst = gstAmount / 2;

      items[index].amount = amount;
      items[index].cgst = halfGst;
      items[index].sgst = halfGst;
      items[index].total = amount + gstAmount;

      return recalcTotals({ ...prev, items });
    });
  }

  function recalcTotals(data: any) {
    let subtotal = 0;
    let cgstTotal = 0;
    let sgstTotal = 0;

    data.items.forEach((i: any) => {
      subtotal += i.amount;
      cgstTotal += i.cgst;
      sgstTotal += i.sgst;
    });

    const grandTotal =
      subtotal +
      cgstTotal +
      sgstTotal +
      Number(data.additionalCharges || 0) +
      Number(data.shippingCharges || 0) -
      Number(data.discount || 0);

    return { ...data, subtotal, cgstTotal, sgstTotal, grandTotal };
  }

  function handleQrUpload(e: any) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => update("bankQrUrl", reader.result as string);
    reader.readAsDataURL(file);
  }

  function addPayment() {
    setForm((prev: any) => ({
      ...prev,
      payments: [...(prev.payments || []), { date: "", mode: "", amount: 0 }],
    }));
  }

  function updatePayment(index: number, key: string, value: any) {
    setForm((prev: any) => {
      const payments = [...prev.payments];
      payments[index] = { ...payments[index], [key]: value };
      return { ...prev, payments };
    });
  }

  function removePayment(index: number) {
    setForm((prev: any) => {
      if (prev.payments.length === 1) return prev;
      const payments = prev.payments.filter((_: any, i: number) => i !== index);
      return { ...prev, payments };
    });
  }

  /* =========================
     DOWNLOAD PDF
  ========================= */
  async function downloadPdf() {
    const newErrors: Record<string, string> = {};

    Object.keys(validators).forEach((key) => {
      const err = validators[key](form[key] || "");
      if (err) newErrors[key] = err;
    });

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      alert("Fix validation errors before download");
      return;
    }

    const res = await fetch("/api/pdf", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const blob = await res.blob();
    window.open(URL.createObjectURL(blob));
  }

  /* =========================
     RENDER
  ========================= */
  return (
    <div className="invoice-page">
      <div className="invoice-grid">
        {/* FORM */}
        <div className="invoice-card form-panel">
          <div className="form-header">
            <h2>Invoice Form</h2>

            <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
              <CurrencySelector />

              <button className="download-btn-header" onClick={downloadPdf}>
                <svg>...</svg> DOWNLOAD INVOICE PDF
              </button>
            </div>
          </div>

          <InvoiceDetails form={form} errors={errors} update={update} />
          <LogoUpload logoUrl={form.logoUrl} onUpload={handleLogo} />

          <div className="dual-section">
            <div className="section-card">
              <SellerForm form={form} errors={errors} update={update} />
            </div>

            <div className="section-card">
              <BuyerForm form={form} errors={errors} update={update} />
            </div>
          </div>

          <ItemsSection
            items={form.items}
            addItem={addItem}
            updateItem={updateItem}
            removeItem={removeItem}
          />

          <BankDetails
            form={form}
            update={update}
            onQrUpload={handleQrUpload}
            qrUrl={form.bankQrUrl}
          />

          <hr />

          <PaymentsSection
            payments={form.payments}
            addPayment={addPayment}
            updatePayment={updatePayment}
            removePayment={removePayment}
          />
        </div>

        {/* PREVIEW */}
        <div className="invoice-card invoice-preview">
          <div className="preview-scale">
            <InvoicePreview data={form} />
          </div>
        </div>
      </div>
    </div>
  );
}
