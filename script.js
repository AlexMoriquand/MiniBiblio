const livresDeDepart = [
  { titre: "Dune",                                              auteur: "Herbert",        annee: 1965, disponible: true,  dansPile: false, reserve: false, couverture: "uploads/couvertures/dune.jpg" },
  { titre: "1984",                                              auteur: "Orwell",         annee: 1949, disponible: false, dansPile: false, reserve: false, couverture: "uploads/couvertures/1984.jpg" },
  { titre: "Fondation",                                         auteur: "Asimov",         annee: 1951, disponible: true,  dansPile: false, reserve: false, couverture: "uploads/couvertures/fondation.jpg" },
  { titre: "Neuromancien",                                      auteur: "Gibson",         annee: 1984, disponible: true,  dansPile: false, reserve: false, couverture: "uploads/couvertures/neuromancien.jpg" },
  { titre: "Le Petit Prince",                                   auteur: "Saint-Exupéry",  annee: 1943, disponible: true,  dansPile: false, reserve: false, couverture: "uploads/couvertures/le-petit-prince.jpg" },
  { titre: "L'Étranger",                                        auteur: "Camus",          annee: 1942, disponible: true,  dansPile: false, reserve: false, couverture: "uploads/couvertures/l-etranger.jpg" },
  { titre: "Les Misérables",                                    auteur: "Hugo",           annee: 1862, disponible: true,  dansPile: false, reserve: false, couverture: "uploads/couvertures/les-miserables.jpg" },
  { titre: "Le Meilleur des mondes",                            auteur: "Huxley",         annee: 1932, disponible: true,  dansPile: false, reserve: false, couverture: "uploads/couvertures/le-meilleur-des-mondes.jpg" },
  { titre: "Fahrenheit 451",                                    auteur: "Bradbury",       annee: 1953, disponible: true,  dansPile: false, reserve: false, couverture: "uploads/couvertures/fahrenheit-451.jpg" },
  { titre: "Le Hobbit",                                         auteur: "Tolkien",        annee: 1937, disponible: true,  dansPile: false, reserve: false, couverture: "uploads/couvertures/le-hobbit.jpg" },
  { titre: "Frankenstein",                                      auteur: "Shelley",        annee: 1818, disponible: true,  dansPile: false, reserve: false, couverture: "uploads/couvertures/frankenstein.jpg" },
  { titre: "Orgueil et Préjugés",                               auteur: "Austen",         annee: 1813, disponible: true,  dansPile: false, reserve: false, couverture: "uploads/couvertures/orgueil-et-prejuges.jpg" },
  { titre: "Le Comte de Monte-Cristo",                          auteur: "Dumas",          annee: 1844, disponible: true,  dansPile: false, reserve: false, couverture: "uploads/couvertures/le-comte-de-monte-cristo.jpg" },
  { titre: "Vingt mille lieues sous les mers",                  auteur: "Verne",          annee: 1870, disponible: true,  dansPile: false, reserve: false, couverture: "uploads/couvertures/vingt-mille-lieues-sous-les-mers.jpg" },
  { titre: "La Main gauche de la nuit",                         auteur: "Le Guin",        annee: 1969, disponible: true,  dansPile: false, reserve: false, couverture: "uploads/couvertures/la-main-gauche-de-la-nuit.jpg" },
  { titre: "Le Guide du voyageur galactique",                   auteur: "Adams",          annee: 1979, disponible: true,  dansPile: false, reserve: false, couverture: "uploads/couvertures/le-guide-du-voyageur-galactique.jpg" },
  { titre: "Les Androïdes rêvent-ils de moutons électriques ?", auteur: "Dick",           annee: 1968, disponible: true,  dansPile: false, reserve: false, couverture: "uploads/couvertures/les-androides-revent-ils.jpg" },
  { titre: "Le Nom de la rose",                                 auteur: "Eco",            annee: 1980, disponible: true,  dansPile: false, reserve: false, couverture: "uploads/couvertures/le-nom-de-la-rose.jpg" },
  { titre: "Cent ans de solitude",                              auteur: "García Márquez", annee: 1967, disponible: true,  dansPile: false, reserve: false, couverture: "uploads/couvertures/cent-ans-de-solitude.jpg" },
  { titre: "La Servante écarlate",                              auteur: "Atwood",         annee: 1985, disponible: true,  dansPile: false, reserve: false, couverture: "uploads/couvertures/la-servante-ecarlate.jpg" },
  { titre: "Le Problème à trois corps",                         auteur: "Liu",            annee: 2008, disponible: true,  dansPile: false, reserve: false, couverture: "uploads/couvertures/le-probleme-a-trois-corps.jpg" },
  { titre: "Germinal",                                          auteur: "Zola",           annee: 1885, disponible: true,  dansPile: false, reserve: false, couverture: "uploads/couvertures/germinal.jpg" },
  { titre: "Madame Bovary",                                     auteur: "Flaubert",       annee: 1857, disponible: true,  dansPile: false, reserve: false, couverture: "uploads/couvertures/madame-bovary.jpg" },
  { titre: "Hypérion",                                          auteur: "Simmons",        annee: 1989, disponible: true,  dansPile: false, reserve: false, couverture: "uploads/couvertures/hyperion.jpg" }
];

const CLE_STOCKAGE = "minibiblio-livres";
const sauvegarde = JSON.parse(localStorage.getItem(CLE_STOCKAGE)) || [];
const livres = livresDeDepart.map(livre => {
  const etat = sauvegarde.find(s => s.titre === livre.titre);
  return etat ? { ...livre, disponible: etat.disponible, dansPile: etat.dansPile, reserve: etat.reserve } : livre;
});

function sauvegarder() {
  localStorage.setItem(CLE_STOCKAGE, JSON.stringify(livres));
}

const catalogue = document.getElementById("catalogue");
const recherche = document.getElementById("recherche");

// bouton vert si disponible, bouton corail pour le mettre de côté sinon
function boutonPrincipal(livre, index) {
  if (livre.disponible) {
    return `<button type="button" class="btn-livre btn-emprunter"
                    data-index="${index}" data-action="emprunter">Emprunter maintenant</button>`;
  }
  return `<button type="button" class="btn-livre btn-reserver ${livre.reserve ? "actif" : ""}"
                  data-index="${index}" data-action="reserver" aria-pressed="${livre.reserve}">
            ${livre.reserve ? "Mis de côté ✓" : "Me le mettre de côté"}
          </button>`;
}

// bouton pile à lire
function boutonPile(livre, index) {
  return `<button type="button" class="btn-livre btn-pile ${livre.dansPile ? "actif" : ""}"
                  data-index="${index}" data-action="pile" aria-pressed="${livre.dansPile}">
            ${livre.dansPile ? "Dans ma pile ✓" : "Ajouter à ma pile"}
          </button>`;
}

function afficherLivres(liste) {
  catalogue.innerHTML = "";          // 1. vider le catalogue

  liste.forEach(livre => {           // 2. parcourir la liste reçue
    // index dans le tableau d'origine (la liste peut être filtrée)
    const index = livres.indexOf(livre);

    // créer la carte
    const carte = `
      <div class="carte">
        <img class="couverture" src="${livre.couverture}" alt="Couverture de ${livre.titre}">
        <h2>${livre.titre}</h2>
        <p>${livre.auteur} (${livre.annee})</p>
        ${boutonPrincipal(livre, index)}
        ${boutonPile(livre, index)}
      </div>
    `;

    // ajouter la carte au catalogue
    catalogue.innerHTML += carte;
  });
}

// réafficher en gardant la recherche en cours
function rafraichir() {
  const texte = recherche.value.toLowerCase();
  const resultats = livres.filter(livre => livre.titre.toLowerCase().startsWith(texte));
  afficherLivres(resultats);
}

recherche.addEventListener("input", rafraichir);

// un seul écouteur pour tous les boutons du catalogue
catalogue.addEventListener("click", (event) => {
  const bouton = event.target.closest(".btn-livre");
  if (!bouton || !bouton.dataset.action) return;

  const livre = livres[bouton.dataset.index];

  switch (bouton.dataset.action) {
    case "emprunter":
      livre.disponible = false;
      break;
    case "reserver":
      livre.reserve = !livre.reserve;
      break;
    case "pile":
      livre.dansPile = !livre.dansPile;
      break;
  }

  sauvegarder();
  rafraichir();
});

afficherLivres(livres);              // afficher tous les livres