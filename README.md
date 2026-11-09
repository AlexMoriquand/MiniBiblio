# MiniBiblio

Une application web de prêt de livres pour gérer le catalogue et les emprunts d'une petite bibliothèque.

![Statut](https://img.shields.io/badge/statut-en%20développement-orange)
![HTML](https://img.shields.io/badge/HTML-5-e34f26)
![CSS](https://img.shields.io/badge/CSS-3-1572b6)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow)

---

## À propos du projet

J'ai voulu créer une application de gestion de livres légère qui permet de :

* consulter le catalogue en un coup d'œil ;
* savoir tout de suite si un livre est disponible ;
* mettre de côté un livre déjà emprunté ;
* se garder une pile de livres à lire.

Le projet avance étape par étape. La version actuelle porte sur l'interface (front-end). L'API et la base de données viendront ensuite.

---

## Fonctionnalités

### Réalisées

* [x] Catalogue de livres affiché sous forme de cartes (titre, auteur, année), généré en JavaScript
* [x] Recherche par titre pendant la saisie
* [x] Bouton vert **Emprunter maintenant** quand le livre est disponible
* [x] Bouton corail **Me le mettre de côté** quand le livre est déjà emprunté
* [x] Bouton lavande **Ajouter à ma pile** pour garder un livre à lire plus tard
* [x] Animation de rayures au survol des boutons

### En cours

* [ ] Action du bouton **Emprunter maintenant**
* [ ] Interface responsive pour mobile

---

## Stack technique

| Couche    | Technologies                                         |
|-----------|------------------------------------------------------|
| Front-end | HTML5, CSS3 (variables CSS), JavaScript (ES6+)       |
| Police    | Fredoka (Google Fonts)                               |
| Outils    | Git, GitHub, VS Code, outils de développement Chrome |

---

## Structure du projet

```
MiniBiblio/
├── README.md
├── index.html   # structure de la page
├── style.css    # apparence (cartes, boutons, couleurs)
└── script.js    # données des livres, affichage et clics
```

---

## Fonctionnement

1. Les livres sont stockés dans un tableau d'objets JavaScript (`titre`, `auteur`, `annee`, `disponible`, `dansPile`, `reserve`).
2. La fonction `afficherLivres` parcourt la liste avec `forEach` et crée une carte pour chaque livre.
3. Selon `disponible`, la carte affiche le bouton vert ou le bouton corail.
4. La recherche filtre le tableau avec `filter` et réaffiche les cartes.
5. Un seul écouteur de clic sur `#catalogue` gère tous les boutons grâce à `data-action`. Le clic modifie les données, puis les cartes sont réaffichées.

---

## Lancer le projet

1. Cloner le dépôt :
   ```bash
   git clone https://github.com/AlexMoriquand/MiniBiblio.git
   cd MiniBiblio
   ```
2. Ouvrir `index.html` dans un navigateur.

Aucune installation n'est nécessaire.

---

## Évolutions prévues

* Sauvegarde des emprunts dans le navigateur (`localStorage`)
* API REST avec Node.js / Express : lister, consulter, ajouter, emprunter, rendre un livre
* Base de données SQL : utilisateurs, livres, emprunts
* Route d'ajout de livre réservée aux administrateurs
* Historique des emprunts et rappels pour les retours en retard

---

## Auteur

**Alexandre Moriquand**

Projet personnel
