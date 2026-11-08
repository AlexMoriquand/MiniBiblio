const livres = [
  { titre: "Dune",         auteur: "Herbert", annee: 1965, disponible: true  },
  { titre: "1984",         auteur: "Orwell",  annee: 1949, disponible: false },
  { titre: "Fondation",    auteur: "Asimov",  annee: 1951, disponible: true  },
  { titre: "Neuromancien", auteur: "Gibson",  annee: 1984, disponible: true  }
];;
const catalogue = document.getElementById("catalogue");

livres.forEach(livre => {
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
    </div>
  `;

  // 3. ajouter la carte au catalogue
  catalogue.innerHTML += carte;
});