const currencyFormatter = new Intl.NumberFormat("fr-TN", {
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

export function formatPriceTND(value: number) {
  return `${currencyFormatter.format(Math.round(value / 1000))} DT`;
}

export function formatCompactNumber(value: number) {
  return new Intl.NumberFormat("en", {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}

export function ratingLabel(value: number) {
  return value.toFixed(1);
}
