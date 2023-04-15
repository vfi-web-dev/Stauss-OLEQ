export const formatDollars = (amount: number | null) => {
  if (amount === null) {
    return "unknown";
  }
  return `$${amount.toLocaleString()}`;
};
