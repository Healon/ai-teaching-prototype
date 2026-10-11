import type { PaymentMethodDTO } from "@/lib/data/types";

/** 描述與銀行展示資料全部經 props 傳入，不載入收款帳號或資料來源。 */
export function PaymentMethodSection({ methods, bank }: {
  methods: PaymentMethodDTO[];
  bank?: { payeeName: string; bankName: string; bankCode: string };
}) {
  const description = (method: PaymentMethodDTO) => (
    <div data-testid="checkout-payment">
      <p className="font-bold text-fg-strong">{method.label}</p>
      {method.id === "bank_transfer" && bank ? (
        <dl className="mt-3 grid gap-x-4 gap-y-2 sm:grid-cols-[8rem_1fr]">
          <dt className="text-fg-muted">收款方</dt><dd>{bank.payeeName}</dd>
          <dt className="text-fg-muted">收款銀行</dt><dd>{bank.bankName}（{bank.bankCode}）</dd>
          <dt className="text-fg-muted">收款帳號</dt><dd>{method.afterCreate}</dd>
        </dl>
      ) : null}
      <p className="mt-4 text-sm text-fg-muted">{method.checkoutSummary}</p>
    </div>
  );
  return (
    <section aria-labelledby="payment-title" data-testid="payment-method" className="rounded-lg border border-line bg-surface p-5">
      <h2 id="payment-title" className="mb-3 text-lg font-bold text-fg-strong">付款方式</h2>
      {methods.length === 1 ? description(methods[0]!) : (
        <fieldset>
          <legend className="sr-only">選擇付款方式</legend>
          {methods.map((method, i) => (
            <div key={method.id} className="mb-4">
              <label className="flex min-h-tap items-center gap-3">
                <input type="radio" name="paymentMethod" value={method.id} defaultChecked={i === 0} />
                {method.label}（{method.ctaLabel}）
              </label>
              {description(method)}
            </div>
          ))}
        </fieldset>
      )}
    </section>
  );
}
