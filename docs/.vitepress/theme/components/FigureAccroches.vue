<script setup lang="ts">
// Séance 11, étape 2 : les trois questions à poser à chaque étape d'un parcours
// (plan de cours, semaine 11 : nombre de clics, nombre de cases, ce qui arrive quand ça ne marche pas).
// Exemples de la boulangerie, pour ne pas donner les réponses de l'activité sur le formulaire.
type Question = {
  symbole: string;
  titre: string;
  test: string;
  avant: string;
  apres: string;
  regle: string;
};

const QUESTIONS: Question[] = [
  {
    symbole: "👆",
    titre: "Combien de gestes ?",
    test: "Comptez les écrans et les clics, du début jusqu'au paiement.",
    avant: "Menu → Produit → Panier → « Créez votre compte » → Confirmez votre courriel → Paiement : 6 écrans",
    apres: "Menu → Produit → Coordonnées → Paiement : 4 écrans",
    regle: "Chaque écran doit faire avancer la personne. Sinon, il part.",
  },
  {
    symbole: "▭",
    titre: "Combien de cases ?",
    test: "Pour chaque case : qu'est-ce qu'on en fait, après ?",
    avant: "L'adresse postale, pour du pain qu'on vient chercher au comptoir",
    apres: "Nom, courriel, cellulaire : 3 cases",
    regle: "Une case dont personne ne se sert part. Une case utile ailleurs y déménage.",
  },
  {
    symbole: "⚠",
    titre: "Et si ça ne marche pas ?",
    test: "Qu'est-ce que la personne voit quand ça bloque ?",
    avant: "« Erreur 402. »",
    apres: "« Votre carte a été refusée. Essayez une autre carte, ou payez au comptoir samedi. »",
    regle: "Un bon message dit ce qui s'est passé et quoi faire maintenant.",
  },
];
</script>

<template>
  <figure class="fig7 fa">
    <div class="fa-grille">
      <article v-for="q in QUESTIONS" :key="q.titre" class="fa-carte">
        <header class="fa-tete">
          <span class="fa-symbole" aria-hidden="true">{{ q.symbole }}</span>
          <strong>{{ q.titre }}</strong>
        </header>
        <p class="fa-test">{{ q.test }}</p>
        <p class="fa-avant"><span class="fa-etiq">✕</span>{{ q.avant }}</p>
        <p class="fa-apres"><span class="fa-etiq">✓</span>{{ q.apres }}</p>
        <p class="fa-regle">{{ q.regle }}</p>
      </article>
    </div>
    <figcaption>
      <strong>Trois questions, à chaque étape du parcours.</strong> Là où la réponse est « trop », la personne risque
      d'abandonner, ou d'appeler Karine. C'est une <em>accroche</em> : on change le récit, ou on lui ajoute un critère
      d'acceptation.
    </figcaption>
  </figure>
</template>

<style scoped>
.fa-grille { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 0.55rem; }
.fa-carte {
  display: grid;
  gap: 0.4rem;
  align-content: start;
  padding: 0.7rem;
  border-radius: 0.75rem;
  background: var(--vp-c-bg);
  font-size: 0.8rem;
  line-height: 1.4;
}
.fa-carte p { margin: 0 !important; line-height: 1.45 !important; }
.fa-tete { display: flex; gap: 0.5rem; align-items: center; font-size: 0.95rem; }
.fa-symbole {
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  border-radius: 0.55rem;
  background: var(--vp-c-yellow-soft);
  font-size: 1.05rem;
  font-weight: 800;
}
.fa-test { padding: 0.35rem 0.5rem; border-radius: 0.45rem; background: var(--vp-c-brand-soft); font-weight: 600; }
.fa-avant, .fa-apres { display: flex; gap: 0.35rem; padding: 0.3rem 0.45rem; border-radius: 0.45rem; }
.fa-avant { background: var(--vp-c-red-soft); color: var(--vp-c-text-2); }
.fa-avant .fa-etiq { color: var(--vp-c-red-1); }
.fa-apres { background: var(--vp-c-green-soft); }
.fa-apres .fa-etiq { color: var(--vp-c-green-1); }
.fa-etiq { flex-shrink: 0; font-weight: 800; }
.fa-regle { font-size: 0.75rem; color: var(--vp-c-text-2); font-style: italic; }
</style>
