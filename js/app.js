/**
 * LeadPredictor – wires the inputs to the calculator, cards and chart.
 */
(() => {
  const $ = (id) => document.getElementById(id);

  const inputs = {
    language: $("language"),
    currency: $("currency"),
    startDate: $("startDate"),
    endDate: $("endDate"),
    revenue: $("revenue"),
    orderValue: $("orderValue"),
    leadRate: $("leadRate"),
    prospectRate: $("prospectRate"),
  };

  function updateSlider(slider, output) {
    const min = +slider.min;
    const max = +slider.max;
    const fill = ((+slider.value - min) / (max - min)) * 100;
    slider.style.setProperty("--fill", `${fill}%`);
    output.textContent = `${(+slider.value).toFixed(2)}%`;
  }

  function updateCard(name, value, percent) {
    $(`${name}Value`).textContent = value.toLocaleString("en-US");
    $(`${name}Percent`).textContent = `${percent}%`;
    $(`${name}Bar`).style.width = `${percent}%`;
  }

  function update() {
    updateSlider(inputs.leadRate, $("leadRateValue"));
    updateSlider(inputs.prospectRate, $("prospectRateValue"));

    const totals = Calculator.funnel({
      revenue: inputs.revenue.value,
      orderValue: inputs.orderValue.value,
      leadRate: inputs.leadRate.value,
      prospectRate: inputs.prospectRate.value,
    });

    updateCard("prospects", totals.prospects, totals.prospects ? 100 : 0);
    updateCard("leads", totals.leads, Calculator.percent(totals.leads, totals.prospects));
    updateCard("customers", totals.customers, Calculator.percent(totals.customers, totals.prospects));

    const months = Calculator.campaignMonths(inputs.startDate.value, inputs.endDate.value);
    FunnelChart.render($("chart"), Calculator.monthlyBreakdown(totals, months), {
      month: I18n.t("month"),
      months: I18n.t("months"),
      prospects: I18n.t("prospects"),
      leads: I18n.t("leads"),
      customers: I18n.t("customers"),
      people: I18n.t("people"),
    });
  }

  inputs.language.addEventListener("change", () => {
    I18n.setLanguage(inputs.language.value);
    update();
  });
  inputs.currency.addEventListener("change", () => I18n.setCurrency(inputs.currency.value));

  ["startDate", "endDate", "revenue", "orderValue", "leadRate", "prospectRate"].forEach((key) =>
    inputs[key].addEventListener("input", update)
  );

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(update, 100);
  });

  I18n.setLanguage(inputs.language.value);
  I18n.setCurrency(inputs.currency.value);
  update();
})();
