type MoneyLike = {
  amount: string;
  currencyCode: string;
};

export function formatMoney(money: MoneyLike): string {
  const amount = Number(money.amount);

  if (!Number.isFinite(amount)) {
    return `${money.currencyCode} ${money.amount}`;
  }

  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: money.currencyCode,
      maximumFractionDigits: 2,
    }).format(amount);
  } catch {
    return `${money.currencyCode} ${money.amount}`;
  }
}
