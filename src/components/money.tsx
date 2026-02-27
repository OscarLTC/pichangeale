interface MoneyProps {
  amount: number;
  currency?: 'PEN' | 'USD';
}

export function Money({ amount, currency = 'PEN' }: MoneyProps) {
  const symbol = currency === 'PEN' ? 'S/' : '$';

  return (
    <span className="font-semibold">
      {symbol}
      {amount.toFixed(2)}
    </span>
  );
}
