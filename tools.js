function formatEuro(amount) {
  return new Intl.NumberFormat("fr-FR", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: 2
  }).format(amount);
}

function showResult(form, message) {
  form.parentElement.querySelector(".tool-result").textContent = message;
}

document.querySelectorAll("[data-calculator]").forEach(function (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    if (!form.reportValidity()) return;

    var values = new FormData(form);
    var result;
    var calculator = form.dataset.calculator;

    if (calculator === "compound") {
      var capital = Number(values.get("capital"));
      var contribution = Number(values.get("versement"));
      var monthlyRate = Number(values.get("taux")) / 100 / 12;
      var months = Number(values.get("duree")) * 12;
      var growth = Math.pow(1 + monthlyRate, months);
      result = monthlyRate === 0
        ? capital + contribution * months
        : capital * growth + contribution * ((growth - 1) / monthlyRate);
      if (!Number.isFinite(result)) {
        showResult(form, "Le résultat dépasse la capacité de ce calculateur. Réduisez les valeurs saisies.");
      } else {
        showResult(form, "Résultat mathématique hypothétique : " + formatEuro(result) + ".");
      }
    } else if (calculator === "purchasing-power") {
      var priceFactor = 1 + Number(values.get("variation")) / 100;
      result = Number(values.get("somme")) / priceFactor;
      if (!Number.isFinite(result)) {
        showResult(form, "Le résultat dépasse la capacité de ce calculateur. Réduisez les valeurs saisies.");
      } else {
        showResult(form, "Valeur équivalente selon cette hypothèse : " + formatEuro(result) + ".");
      }
    } else if (calculator === "budget") {
      var income = Number(values.get("revenu"));
      showResult(form, "Répartition indicative : besoins " + formatEuro(income * 0.5) +
        " · envies " + formatEuro(income * 0.3) +
        " · épargne ou dettes " + formatEuro(income * 0.2) + ".");
    } else if (calculator === "emergency") {
      result = Number(values.get("depenses")) * Number(values.get("mois"));
      if (!Number.isFinite(result)) {
        showResult(form, "Le résultat dépasse la capacité de ce calculateur. Réduisez les valeurs saisies.");
      } else {
        showResult(form, "Objectif arithmétique choisi : " + formatEuro(result) + ".");
      }
    }
  });
});
