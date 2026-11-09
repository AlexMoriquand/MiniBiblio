const livres = [
  { titre: "Dune",         auteur: "Herbert", annee: 1965, disponible: true  },
  { titre: "1984",         auteur: "Orwell",  annee: 1949, disponible: false },
  { titre: "Fondation",    auteur: "Asimov",  annee: 1951, disponible: true  },
  { titre: "Neuromancien", auteur: "Gibson",  annee: 1984, disponible: true  }
];;
const catalogue = document.getElementById("catalogue");


function afficherLivres(liste) {
  catalogue.innerHTML = "";          // 1. vider le catalogue

  liste.forEach(livre => {           // 2. parcourir la liste reçue (et non plus "livres")
        // créer le badge
  let badge;
  if (livre.disponible) {
    badge = `<span class="badge disponible">Disponible</span>`;
  } else {
    badge = `<span class="badge emprunte">Emprunté</span>`;
  }

  //créer la carte en y insérant le badge
  const carte = `
    <div class="carte">
      <h2>${livre.titre}</h2>
      ${badge}
      <p>${livre.auteur} (${livre.annee})</p>
      <button class="button-56">Emprunter</button>
    </div>
  `;

  //ajouter la carte au catalogue
  catalogue.innerHTML += carte;
  });
}

const recherche = document.getElementById("recherche");

recherche.addEventListener("input", () => {
  const texte = recherche.value.toLowerCase();   

  const resultats = livres.filter(livre => livre.titre.toLowerCase().startsWith(texte));

  afficherLivres(resultats);
});

afficherLivres(livres);              //afficher tous les livres

addEventListener("click", () => {
  livres.forEach(livre => {
    if (livre.disponible) {
      livre.disponible = false;
    } else {
      livre.disponible = true;
    }
  });
  afficherLivres(livres);
});

