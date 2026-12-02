<script setup lang="ts">
// Séance 10, étape 3 : les cinq défauts d'un récit (plan de cours, semaine 10),
// chacun avec sa question-test, un récit raté et sa réécriture. Exemples de la boulangerie
// (séances 8 et 9), pour ne pas donner les réponses de l'activité sur les récits de Mélanie.
type Defaut = {
  cle: string;
  symbole: string;
  nom: string;
  test: string;
  avant: string;
  apres: string[];
  trucs: string;
};

const DEFAUTS: Defaut[] = [
  {
    cle: "gros",
    symbole: "⧉",
    nom: "Trop gros",
    test: "Contient-il plusieurs actions, ou tout un pan du site ?",
    avant: "En tant que cliente, je veux commander, payer d'avance et voir le menu de la semaine, afin de gagner du temps.",
    apres: [
      "… je veux voir le menu de la semaine, afin de savoir s'il y aura du pain aux olives samedi.",
      "… je veux réserver mon pain du samedi, afin de ne pas trouver la tablette vide.",
      "… je veux payer d'avance, afin de passer prendre mon sac sans faire la file.",
    ],
    trucs: "Signes : plusieurs « et », « gérer », « tout ».",
  },
  {
    cle: "utilite",
    symbole: "↺",
    nom: "Sans utilité claire",
    test: "Le « afin de » dit-il autre chose que le « je veux » ?",
    avant: "En tant que cliente, je veux voir le menu de la semaine, afin de voir le menu.",
    apres: ["… afin de savoir s'il y aura du pain aux olives samedi, avant de me déplacer."],
    trucs: "Signes : le « afin de » répète, ou il manque.",
  },
  {
    cle: "verif",
    symbole: "?",
    nom: "Impossible à vérifier",
    test: "Peut-on répondre par oui ou par non : est-ce fait ?",
    avant: "En tant que cliente âgée, je veux que la commande soit facile, afin de commander seule.",
    apres: ["… je veux commander en trois écrans au plus, avec du texte que je peux agrandir, afin de commander sans l'aide de ma fille."],
    trucs: "Signes : facile, simple, rapide, beau, moderne, convivial.",
  },
  {
    cle: "flou",
    symbole: "≈",
    nom: "Flou",
    test: "Sait-on pour qui, et de quoi on parle ?",
    avant: "En tant qu'utilisateur, je veux gérer les produits, afin que ce soit à jour.",
    apres: ["En tant que propriétaire, je veux marquer un produit « épuisé », afin que personne ne le commande pour rien."],
    trucs: "Signes : utilisateur, client, les informations, les choses.",
  },
  {
    cle: "solution",
    symbole: "⚙",
    nom: "Impose une solution",
    test: "Nomme-t-il un outil ou une technique ?",
    avant: "En tant que cliente, je veux une application Shopify, afin de commander mon pain.",
    apres: ["En tant que cliente pressée, je veux commander mon pain depuis mon téléphone, afin de ne pas faire la file."],
    trucs: "Signes : un nom d'outil, application, API, base de données, clavardage.",
  },
];
</script>

<template>
  <figure class="fig7 cd">
    <div class="cd-grille">
      <article v-for="d in DEFAUTS" :key="d.cle" class="cd-carte">
        <header class="cd-tete">
          <span class="cd-symbole" aria-hidden="true">{{ d.symbole }}</span>
          <strong>{{ d.nom }}</strong>
        </header>
        <p class="cd-test">{{ d.test }}</p>
        <p class="cd-avant"><span class="cd-etiq">✕</span>{{ d.avant }}</p>
        <div class="cd-apres">
          <p v-for="(a, i) in d.apres" :key="i"><span class="cd-etiq">✓</span>{{ a }}</p>
        </div>
        <p class="cd-trucs">{{ d.trucs }}</p>
      </article>
    </div>
    <figcaption>
      <strong>Cinq défauts, cinq questions à se poser.</strong> Un récit peut en avoir plus d'un : on règle d'abord le
      plus grave. Un récit trop gros ne se corrige pas, il se <em>coupe</em> en plusieurs récits plus petits.
    </figcaption>
  </figure>
</template>

<style scoped>
.cd-grille { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 0.55rem; }
.cd-carte {
  display: grid;
  gap: 0.4rem;
  align-content: start;
  padding: 0.7rem;
  border-radius: 0.75rem;
  background: var(--vp-c-bg);
  font-size: 0.78rem;
  line-height: 1.4;
}
.cd-tete { display: flex; gap: 0.5rem; align-items: center; font-size: 0.95rem; }
.cd-symbole {
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  border-radius: 0.55rem;
  background: var(--vp-c-red-soft);
  color: var(--vp-c-red-1);
  font-size: 1.1rem;
  font-weight: 800;
}
.cd-test {
  margin: 0 !important;
  padding: 0.35rem 0.5rem;
  border-radius: 0.45rem;
  background: var(--vp-c-brand-soft);
  font-weight: 600;
  color: var(--vp-c-text-1);
}
.cd-avant, .cd-apres p { margin: 0 !important; display: flex; gap: 0.35rem; }
.cd-carte p { line-height: 1.45 !important; }
.cd-avant { padding: 0.3rem 0.45rem; border-radius: 0.45rem; background: var(--vp-c-red-soft); color: var(--vp-c-text-2); }
.cd-avant .cd-etiq { color: var(--vp-c-red-1); }
.cd-apres p { padding: 0.3rem 0.45rem; border-radius: 0.45rem; background: var(--vp-c-green-soft); }
.cd-apres { display: grid; gap: 0.25rem; }
.cd-apres .cd-etiq { color: var(--vp-c-green-1); }
.cd-etiq { flex-shrink: 0; font-weight: 800; }
.cd-trucs { margin: 0 !important; font-size: 0.72rem; color: var(--vp-c-text-2); font-style: italic; }
</style>
