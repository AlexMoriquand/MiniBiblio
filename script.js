const livres = [
  { titre: "Dune",         auteur: "Herbert", annee: 1965, disponible: true,  dansPile: false, reserve: false },
  { titre: "1984",         auteur: "Orwell",  annee: 1949, disponible: false, dansPile: false, reserve: false },
  { titre: "Fondation",    auteur: "Asimov",  annee: 1951, disponible: true,  dansPile: false, reserve: false },
  { titre: "Neuromancien", auteur: "Gibson",  annee: 1984, disponible: true,  dansPile: false, reserve: false }
];

const catalogue = document.getElementById("catalogue");
const recherche = document.getElementById("recherche");

// bouton vert si disponible, bouton corail pour le mettre de côté sinon
function boutonPrincipal(livre, index) {
  if (livre.disponible) {
    return `<button type="button" class="btn-livre btn-emprunter">Emprunter maintenant</button>`;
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
    case "reserver":
      livre.reserve = !livre.reserve;
      break;
    case "pile":
      livre.dansPile = !livre.dansPile;
      break;
  }

  rafraichir();
});

afficherLivres(livres);              // afficher tous les livres
