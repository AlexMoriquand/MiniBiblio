# 📚 MiniBiblio

> Une application web de prêt de livres, pensée pour gérer simplement le catalogue et les emprunts d'une petite bibliothèque.

![Statut](https://img.shields.io/badge/statut-en%20développement-orange)
![HTML](https://img.shields.io/badge/HTML-5-e34f26)
![CSS](https://img.shields.io/badge/CSS-3-1572b6)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)

---

## 💡 À propos du projet

L'idée de MiniBiblio est née d'un constat simple : beaucoup de petites bibliothèques (associations, écoles, bibliothèques de quartier ou entre collègues) gèrent encore leurs prêts dans un tableur.

J'ai voulu créer une application légère qui permet de :

* consulter le catalogue en un coup d'œil ;
* savoir immédiatement si un livre est disponible ;
* emprunter et rendre un livre en un clic.

Le projet est développé étape par étape. La première version, en cours, porte sur l'interface (front-end) ; l'API et la base de données viendront ensuite.

---

## ✨ Fonctionnalités

### Réalisées

* [x] Affichage du catalogue de livres sous forme de cartes, généré en JavaScript
* [x] Badge d'état **Disponible** (vert) / **Emprunté** (rouge)
* [x] Structure du code séparée en trois fichiers : HTML, CSS et JavaScript

### En cours

* [ ] Affichage de l'auteur et de l'année sur chaque carte
* [ ] Mise en forme des cartes et interface responsive (Flexbox)
* [ ] Recherche par titre en temps réel (le champ est en place, le filtrage reste à coder)
* [ ] Bouton « Emprunter » avec mise à jour instantanée de l'affichage

---

## 🛠️ Stack technique

| Couche    | Technologies                                         |
|-----------|------------------------------------------------------|
| Front-end | HTML5, CSS3 (variables CSS), JavaScript (ES6+)       |
| Outils    | Git, GitHub, VS Code, outils de développement Chrome |

---

## 📂 Structure du projet

```
minibiblio/
├── README.md
├── index.html   # structure de la page
├── style.css    # apparence (cartes, badges, couleurs)
└── script.js    # données des livres et génération des cartes
```

---

## ⚙️ Fonctionnement

1. Les livres sont stockés dans un tableau d'objets JavaScript (`titre`, `auteur`, `annee`, `disponible`).
2. Une boucle `forEach` parcourt ce tableau et crée une carte HTML pour chaque livre.
3. Selon la valeur de `disponible`, la carte reçoit un badge vert ou rouge.
4. Les cartes sont insérées dans la page, dans la zone `#catalogue`.

---

## 🚀 Lancer le projet

1. Cloner le dépôt :
   ```bash
   git clone https://github.com/<utilisateur>/minibiblio.git
   cd minibiblio
   ```
2. Ouvrir `index.html` dans un navigateur.

Aucune installation n'est nécessaire.

---

## 🗺️ Évolutions prévues

* Sauvegarde des emprunts dans le navigateur (`localStorage`)
* API REST avec Node.js / Express : lister, consulter, ajouter, emprunter, rendre un livre
* Base de données SQL : utilisateurs, livres, emprunts
* Espace administrateur sécurisé pour ajouter des livres
* Historique des emprunts et rappels pour les retours en retard

## 👩‍💻 Auteur

**Alexandre Moriquand**

Projet personnel 