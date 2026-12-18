const sessionPrices: Record<string, number> = {
  "12:00": 300,
  "16:00": 400,
  "20:00": 500,
};
const optionPrices: Record<string, number> = {
  popcorn: 200,
  drink: 150,
  glasses: 100,
};

export function calculateBookingTotal(
  session: string,
  options: string[],
): number {
  const sessionPrice = sessionPrices[session];
  if (sessionPrice === undefined) {
    return 0;
  }
  let total = sessionPrice;
  for (const option of options) {
    const optionPrice = optionPrices[option];
    if (optionPrice === undefined) {
      return 0;
    }
    total += optionPrice;
  }
  return total;
}
