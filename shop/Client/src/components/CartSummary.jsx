import { money } from "../api.js";

export default function CartSummary({ summary }) {
  return (
    <dl className="summary">
      <dt>Items</dt><dd>{summary.totalQuantity}</dd>
      <dt>Subtotal</dt><dd>{money(summary.subtotal)}</dd>
      <dt>Discount</dt><dd>−{money(summary.discount)}</dd>
      <dt className="total">Total</dt><dd className="total">{money(summary.total)}</dd>
    </dl>
  );
}