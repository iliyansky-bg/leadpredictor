/**
 * LeadPredictor – funnel calculations.
 *
 * Formula 01: customers = revenue / average order value
 * Formula 02: leads     = customers * 100 / lead response rate
 * Formula 03: prospects = leads * 100 / prospect response rate
 *
 * Results are rounded up, because you can't win part of a customer.
 */
const Calculator = (() => {
  const toNumber = (value) => {
    const n = parseFloat(value);
    return Number.isFinite(n) ? n : 0;
  };

  function funnel({ revenue, orderValue, leadRate, prospectRate }) {
    revenue = toNumber(revenue);
    orderValue = toNumber(orderValue);
    leadRate = toNumber(leadRate);
    prospectRate = toNumber(prospectRate);

    if (revenue <= 0 || orderValue <= 0 || leadRate <= 0 || prospectRate <= 0) {
      return { customers: 0, leads: 0, prospects: 0 };
    }

    const customers = Math.ceil(revenue / orderValue);
    const leads = Math.ceil((customers * 100) / leadRate);
    const prospects = Math.ceil((leads * 100) / prospectRate);
    return { customers, leads, prospects };
  }

  /** Number of whole campaign months between two ISO dates (min 1). */
  function campaignMonths(start, end) {
    const s = new Date(start);
    const e = new Date(end);
    if (isNaN(s) || isNaN(e) || e <= s) return 1;
    const days = (e - s) / 86400000;
    return Math.max(1, Math.round(days / 30.4375));
  }

  /** Cumulative month-by-month targets, growing linearly to the totals. */
  function monthlyBreakdown(totals, months) {
    return Array.from({ length: months }, (_, i) => {
      const share = (i + 1) / months;
      return {
        month: i + 1,
        prospects: Math.round(totals.prospects * share),
        leads: Math.round(totals.leads * share),
        customers: Math.round(totals.customers * share),
      };
    });
  }

  const percent = (part, whole) => (whole > 0 ? Math.round((part / whole) * 100) : 0);

  return { funnel, campaignMonths, monthlyBreakdown, percent };
})();
