"use client";
import { useCurrencyStore } from "@/store/currencyStore";

export default function Totals({ data }: { data: any }) {
  const { code, symbol } = useCurrencyStore();
  const isIndia = code === "INR";

  return (
    <div className="lower-row">
      {/* BANK + SHIPPING */}
      <div className="bank-ship">
        <div className="bank">
          <div className="title">Bank Details</div>
          <div>Name: {data.accountName}</div>
          <div>Account No.: {data.accountNumber}</div>
          <div>IFSC: {data.ifsc}</div>
          <div>Bank: {data.bankName}</div>

          {data.bankQrUrl && (
            <img src={data.bankQrUrl} alt="QR Code" className="bank-qr" />
          )}
        </div>

        <div className="ship">
          <div className="title">Ship To</div>
          <div>{data.shippingAddress}</div>
        </div>
      </div>

      {/* TOTALS */}
      <div className="totals">
        <div>
          <span>Subtotal:</span>
          <span>
            {symbol} {data.subtotal}
          </span>
        </div>

        {isIndia && (
          <>
            <div>
              <span>CGST:</span>
              <span>
                {symbol} {data.cgstTotal}
              </span>
            </div>
            <div>
              <span>SGST:</span>
              <span>
                {symbol} {data.sgstTotal}
              </span>
            </div>
          </>
        )}

        <div>
          <span>Additional Charges:</span>
          <span>
            {symbol} {data.additionalCharges}
          </span>
        </div>

        <div>
          <span>Shipping Charges:</span>
          <span>
            {symbol} {data.shippingCharges}
          </span>
        </div>

        <div>
          <span>Discount:</span>
          <span>
            {symbol} {data.discount}
          </span>
        </div>

        <div className="grand">
          <span>Total ({code}):</span>
          <span>
            {symbol} {data.grandTotal}
          </span>
        </div>
      </div>
    </div>
  );
}
