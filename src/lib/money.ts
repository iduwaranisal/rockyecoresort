/** One place for how prices are written across the site and the admin. */
export function formatMoney(amount: number, currency: string = 'USD'): string {
  const value = amount.toLocaleString('en-US');
  return currency === 'USD' ? `US$${value}` : `${currency} ${value}`;
}
