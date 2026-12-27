var journeyForm = document.getElementById("journey-form");
var journeyResult = document.getElementById("journey-result");

var readingPaths = {
  banque: [
    ["Comment fonctionnent les banques", "../articles/banques.html"],
    ["Création monétaire et bilan bancaire", "ressource.html?ressource=lecon-creation"],
    ["Lire un bilan comptable", "ressource.html?ressource=lecon-bilan"]
  ],
  prix: [
    ["Comprendre l'inflation", "../articles/inflation.html"],
    ["Comment est construit l'indice harmonisé", "ressource.html?ressource=article-methode-ipch"],
    ["Lire l'inflation dans la zone euro", "ressource.html?ressource=article-ipch-zone-euro"]
  ],
  budget: [
    ["Constituer une épargne de précaution", "ressource.html?ressource=lecon-fonds-urgence"],
    ["La méthode budgétaire 50 / 30 / 20", "ressource.html?ressource=lecon-50-30-20"],
    ["Essayer les outils éducatifs", "outils.html"]
  ],
  marches: [
    ["Comprendre le PEA et les ETF indiciels", "ressource.html?ressource=lecon-pea-etf"],
    ["Comprendre les ETF obligataires", "ressource.html?ressource=article-etf-obligataires"],
    ["Introduction à la valorisation", "ressource.html?ressource=lecon-valorisation"]
  ]
};

if (journeyForm && journeyResult) {
  journeyForm.addEventListener("submit", function (event) {
    event.preventDefault();
    var path = readingPaths[journeyForm.elements.objectif.value];
    var level = journeyForm.elements.niveau.value;
    var pace = journeyForm.elements.rythme.value;
    journeyResult.replaceChildren();

    if (!path) {
      journeyResult.textContent = "Choisissez un thème proposé pour afficher votre parcours.";
      return;
    }

    var heading = document.createElement("strong");
    heading.textContent = level === "debut"
      ? "Départ conseillé : commencez par ces notions de base."
      : "Parcours d'approfondissement suggéré.";
    journeyResult.appendChild(heading);
    var list = document.createElement("ol");

    (pace === "court" ? path.slice(0, 2) : path).forEach(function (item) {
      var row = document.createElement("li");
      var link = document.createElement("a");
      link.href = item[1];
      link.textContent = item[0];
      row.appendChild(link);
      list.appendChild(row);
    });

    journeyResult.appendChild(list);
  });
}
