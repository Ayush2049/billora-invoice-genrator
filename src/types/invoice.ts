export interface InvoiceItem {
  description: string;
  hsnSac: string;
  gstRate: number;
  quantity: number;
  rate: number;
  amount: number;
  cgst: number;
  sgst: number;
  total: number;
}
export interface Payment {
  date: string;
  mode: string;
  amount: number;
}

export interface InvoiceData {
  logoUrl: string;
  invoiceNumber: string;
  invoiceDate: string;
  dueDate: string;

  sellerName: string;
  sellerAddress: string;
  sellerGSTIN: string;
  sellerPAN: string;
  sellerEmail: string;
  sellerPhone: string;

  buyerName: string;
  buyerAddress: string;
  buyerGSTIN: string;
  buyerPAN: string;
  buyerEmail: string;
  buyerPhone: string;

  items: InvoiceItem[];

  subtotal: number;
  cgstTotal: number;
  sgstTotal: number;
  additionalCharges: number;
  shippingCharges: number;
  discount: number;
  grandTotal: number;

  payments: Payment[];
}
