/**
 * LeadPredictor – translations and currency settings.
 */
const I18n = (() => {
  const translations = {
    en: {
      language: "Language",
      currency: "Currency",
      campaignStart: "Campaign Start",
      campaignEnd: "Campaign End",
      totalRevenue: "Total Revenue",
      avgOrderValue: "Avg. Order Value",
      prospects: "Prospects",
      leads: "Leads",
      customers: "Customers",
      leadResponseRate: "Lead Response Rate",
      prospectResponseRate: "Prospect Response Rate",
      month: "Month",
      months: "Months",
      people: "people",
    },
    bg: {
      language: "Език",
      currency: "Валута",
      campaignStart: "Начало на кампанията",
      campaignEnd: "Край на кампанията",
      totalRevenue: "Общ оборот",
      avgOrderValue: "Средна стойност на поръчка",
      prospects: "Контакти",
      leads: "Потенциални клиенти",
      customers: "Клиенти",
      leadResponseRate: "Процент отговори от потенциални клиенти",
      prospectResponseRate: "Процент отговори от контакти",
      month: "Месец",
      months: "Месеци",
      people: "души",
    },
  };

  const currencies = {
    USD: { symbol: "$" },
    EUR: { symbol: "€" },
    GBP: { symbol: "£" },
  };

  let current = "en";

  function setLanguage(lang) {
    current = translations[lang] ? lang : "en";
    document.documentElement.lang = current;
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = t(node.dataset.i18n);
    });
  }

  const t = (key) => translations[current][key] ?? translations.en[key] ?? key;

  function setCurrency(code) {
    const { symbol } = currencies[code] || currencies.USD;
    document.querySelectorAll(".currency-symbol").forEach((node) => {
      node.textContent = symbol;
    });
  }

  return { setLanguage, setCurrency, t };
})();
