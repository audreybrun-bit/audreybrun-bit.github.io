/* -------------------------------------------------------------------
   RunSync – Interactivité du site
   Fichier : script.js
   Rôle : gérer les effets visuels et les interactions (logo, simulateur,
          carrousels, horloge, FAQ, cartes équipe)
--------------------------------------------------------------------- */


/* ============================================================
   1. AJOUTER un effet lumineux sur l'image "runner" au survol
      (uniquement sur les pages où l'élément existe)
============================================================ */
document.addEventListener("DOMContentLoaded", function () {
  // Chercher l'élément avec l'ID runnerImage (peut ne pas exister sur toutes les pages)
  const runner = document.getElementById('runnerImage');

  // Vérifier si runner est trouvé avant d'ajouter des événements
  if (runner) {
    // Ajouter un effet lumineux vert quand la souris entre sur l'image
    runner.addEventListener('mouseover', () => {
      runner.style.filter = "brightness(1.2) drop-shadow(0 0 15px #3BC77F)";
    });

    // Enlever l'effet lumineux quand la souris quitte l'image
    runner.addEventListener('mouseleave', () => {
      runner.style.filter = "none";
    });
  }
});


/* ============================================================
   2. FAIRE tourner le logo une fois au chargement de la page
      (puis laisser le hover CSS gérer les rotations suivantes)
============================================================ */
document.addEventListener("DOMContentLoaded", function () {
  // Chercher l'image de logo dans le header
  const logo = document.querySelector('.logo-img');

  // Vérifier que le logo existe (cas normal : oui, sur toutes les pages)
  if (logo) {
    // Appliquer une rotation complète au chargement
    logo.style.transition = 'transform 0.8s ease-in-out';
    logo.style.transform = 'rotate(360deg)';

    // Remettre le logo à 0° après l'animation
    setTimeout(() => {
      logo.style.transform = 'rotate(0deg)';
      // (On peut garder la transition pour le hover CSS, donc on ne la supprime pas)
    }, 800);
  }
});


/* ============================================================
   3. GÉRER le simulateur de foulée (uniquement sur index.html)
============================================================ */
document.addEventListener("DOMContentLoaded", function () {
  // Chercher le formulaire du simulateur de foulée
  const fouleeForm = document.getElementById('fouleeForm');

  // Ne rien faire si le formulaire n'existe pas (page équipe / contact)
  if (!fouleeForm) return;

  // Ajouter un écouteur sur la soumission du formulaire
  fouleeForm.addEventListener('submit', function (e) {
    // Empêcher l'envoi réel du formulaire (pas de rechargement de page)
    e.preventDefault();

    // Récupérer le niveau sélectionné
    const niveau = document.getElementById('niveau').value;
    // Récupérer l'objectif sélectionné
    const objectif = document.getElementById('objectif').value;

    // Créer une variable pour construire le texte de résultat
    let result = "";

    // Ajouter un conseil selon le niveau
    if (niveau === "Débutant") {
      result += "Astuce : commencez doucement, privilégiez la régularité. ";
    } else if (niveau === "Intermédiaire") {
      result += "Astuce : variez les allures et travaillez la technique. ";
    } else {
      result += "Astuce : analysez vos données RunSync pour optimiser chaque séance. ";
    }

    // Ajouter un conseil selon l'objectif
    if (objectif === "Endurance") {
      result += "RunSync vous recommande des séances longues et progressives, en gardant un œil sur la fatigue.";
    } else if (objectif === "Vitesse") {
      result += "Ajoutez quelques sprints courts, RunSync suivra votre récupération.";
    } else {
      result += "Écoutez les alertes RunSync pour éviter les blessures et bien récupérer.";
    }

    // Chercher la zone où afficher le résultat personnalisé
    const analyseResult = document.getElementById('analyseResult');

    // Vérifier que cette zone existe avant d'y écrire
    if (analyseResult) {
      analyseResult.textContent = result;
    }
  });
});


/* ============================================================
   4. FAIRE défiler les images des cartes avantages (carrousel)
============================================================ */
document.addEventListener("DOMContentLoaded", function () {
  // Sélectionner toutes les cartes d'avantages
  const cards = document.querySelectorAll('.highlight-card');

  // Parcourir chaque carte
  cards.forEach(card => {
    // Récupérer toutes les images de carrousel dans la carte
    const images = card.querySelectorAll('.carousel-img');
    // Initialiser l'index de l'image affichée
    let current = 0;

    // Si la carte a plusieurs images, lancer le carrousel automatique
    if (images.length > 1) {
      // Afficher la première image au début
      images[0].classList.add("active");

      // Changer d'image toutes les 2,2 secondes
      setInterval(() => {
        // Enlever la classe active de l'image actuelle
        images[current].classList.remove("active");
        // Passer à l'image suivante (boucler avec le modulo)
        current = (current + 1) % images.length;
        // Ajouter la classe active à la nouvelle image
        images[current].classList.add("active");
      }, 2200);
    } else if (images.length === 1) {
      // S'il n'y a qu'une seule image, la rendre visible
      images[0].classList.add("active");
    }
  });
});


/* ============================================================
   5. METTRE À JOUR l’horloge du footer toutes les secondes
============================================================ */
// Définir la fonction qui actualise l'heure
function UpdateClock() {
  // Chercher l'élément qui affichera l'heure
  const clockEl = document.getElementById('clock');

  // Si l'élément n'existe pas (page sans horloge), arrêter la fonction
  if (!clockEl) return;

  // Créer un objet Date avec l'heure actuelle
  const now = new Date();

  // Récupérer jour, mois, annee et les formater
  const jour = now.getDate().toString().padStart(2, '0');
  const mois = (now.getMonth() + 1).toString().padStart(2, '0');
  const annee = now.getFullYear();

  // Récupérer heures, minutes, secondes et les formater sur 2 chiffres
  const heures = now.getHours().toString().padStart(2, '0');
  const minutes = now.getMinutes().toString().padStart(2, '0');
  const secondes = now.getSeconds().toString().padStart(2, '0');

  // Afficher l'heure formatée dans le span
  clockEl.textContent = `${jour}/${mois}/${annee} ${heures}:${minutes}:${secondes}`;


  // Planifier un nouvel appel à UpdateClock dans 1 seconde
  setTimeout(UpdateClock, 1000);
}

// Démarrer l'horloge une fois que le DOM est prêt
document.addEventListener('DOMContentLoaded', function () {
  // Ne lancer l'horloge que si l’élément #clock existe
  if (document.getElementById('clock')) {
    UpdateClock();
  }
});


/* ============================================================
   6. GÉRER la FAQ : afficher / cacher la réponse au clic
============================================================ */
document.addEventListener("DOMContentLoaded", function () {
  // Sélectionner tous les blocs FAQ (question + réponse)
  const faqItems = document.querySelectorAll(".faq-item");

  // Parcourir chaque bloc FAQ
  faqItems.forEach(item => {
    // Chercher l'élément qui contient la question
    const question = item.querySelector(".faq-question");

    // Vérifier que la question existe
    if (question) {
      // Ajouter un écouteur de clic sur la question
      question.addEventListener("click", () => {
        // Basculer la classe .active sur le bloc entier
        // (le CSS affiche ou masque .faq-answer selon cette classe)
        item.classList.toggle("active");
      });
    }
  });
});


/* ============================================================
   7. AJOUTER un effet "fade-in" sur les cartes équipe au scroll
============================================================ */
document.addEventListener("DOMContentLoaded", function () {
  // Sélectionner toutes les cartes de l'équipe
  const cards = document.querySelectorAll('.team-card');

  // Masquer et décaler légèrement chaque carte au départ
  for (let card of cards) {
    card.style.opacity = 0;
    card.style.transform = "translateY(40px)";
  }

  // Définir la fonction qui fera apparaître les cartes visibles
  function revealCards() {
    for (let card of cards) {
      // Récupérer la position de la carte dans la fenêtre
      const rect = card.getBoundingClientRect();

      // Vérifier si la carte est presque visible (20px avant le bas de l'écran)
      if (rect.top < window.innerHeight - 20) {
        // Appliquer une transition douce
        card.style.transition = "opacity 0.7s, transform 0.8s";
        // Rendre la carte visible
        card.style.opacity = 1;
        // Remettre la carte à sa position normale
        card.style.transform = "translateY(0)";
      }
    }
  }

  // Lancer revealCards quand on scroll
  window.addEventListener('scroll', revealCards);

  // Lancer revealCards une première fois au chargement
  revealCards();
});

