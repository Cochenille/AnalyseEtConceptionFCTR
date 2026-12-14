<script setup lang="ts">
// Séance 12, étape 3 : la grille qui servira à juger les maquettes (séance 13).
// Cinq critères (B, O, F, C, A) tirés des règles de l'étape 2, trois niveaux de gravité,
// et la façon d'écrire un problème pour qu'il ne soit pas un simple « je n'aime pas ».
const CRITERES = [
  { lettre: "B", nom: "Le besoin", question: "Peut-on faire le récit jusqu'au bout ? Ses critères d'acceptation sont-ils respectés ?", source: "Le récit et le parcours" },
  { lettre: "O", nom: "L'organisation", question: "Ce que la personne cherche est-il en premier, dans l'ordre où elle en a besoin ?", source: "Règle 1" },
  { lettre: "F", nom: "La facilité", question: "Sait-on où on est, quoi faire, et quoi faire quand ça ne marche pas ?", source: "Règles 2 et 3" },
  { lettre: "C", nom: "La cohérence", question: "Les mêmes choses ont-elles le même nom et la même apparence partout ?", source: "Règle 4" },
  { lettre: "A", nom: "L'accessibilité", question: "Tout le monde peut-il lire et utiliser l'écran : contraste, taille, texte des boutons ?", source: "Règle 5" },
];

const GRAVITES = [
  { cle: "bloquant", nom: "Bloquant", def: "La personne ne peut pas finir, ou se trompe sans le savoir.", action: "On corrige avant de programmer." },
  { cle: "genant", nom: "Gênant", def: "Elle finit, mais perd du temps ou doit deviner.", action: "On corrige dans cette étape." },
  { cle: "mineur", nom: "Mineur", def: "Un détail qui ne change rien au résultat.", action: "On corrige si on a le temps." },
];
</script>

<template>
  <figure class="fig7 gm">
    <div class="gm-colonnes">
      <div>
        <p class="gm-sous">Cinq critères</p>
        <ol class="gm-criteres">
          <li v-for="c in CRITERES" :key="c.lettre">
            <span class="gm-lettre">{{ c.lettre }}</span>
            <span>
              <strong>{{ c.nom }}</strong> <small>· {{ c.source }}</small>
              <span class="gm-q">{{ c.question }}</span>
            </span>
          </li>
        </ol>
      </div>
      <div>
        <p class="gm-sous">Trois niveaux de gravité</p>
        <ul class="gm-gravites">
          <li v-for="g in GRAVITES" :key="g.cle" :class="'is-' + g.cle">
            <strong>{{ g.nom }}</strong>
            <span>{{ g.def }}</span>
            <small>{{ g.action }}</small>
          </li>
        </ul>
      </div>
    </div>

    <p class="gm-sous">Écrire un problème, pas une opinion</p>
    <div class="gm-formule">
      <span class="gm-bloc">Qui ?</span><span class="gm-plus">+</span>
      <span class="gm-bloc">À quelle étape ?</span><span class="gm-plus">+</span>
      <span class="gm-bloc">Qu'est-ce qui bloque ?</span><span class="gm-plus">→</span>
      <span class="gm-bloc is-grille">Critère · Gravité</span>
    </div>
    <div class="gm-exemple">
      <p class="gm-avant">« Je n'aime pas la page du paiement. »</p>
      <span class="gm-fleche" aria-hidden="true">→</span>
      <p class="gm-apres">
        Sarah, qui lit seulement l'anglais, arrive au paiement (étape 6) : les conditions d'annulation sont en français,
        elle ne sait pas si elle sera remboursée.
        <span class="gm-etiquette">B · Bloquant</span>
      </p>
    </div>

    <figcaption>
      <strong>Le test du goût.</strong> Pouvez-vous dire qui ça dérange, à quelle étape, et ce que ça lui coûte ? Oui :
      c'est un problème, il va dans la grille. Non : c'est un goût, on le note sans le corriger. Une exception : ce que le
      client a déjà décidé (le vert forêt, les vraies photos) n'est plus un goût, c'est une exigence.
    </figcaption>
  </figure>
</template>

<style scoped>
.gm-colonnes { display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 2fr); gap: 1rem; }
@media (max-width: 720px) { .gm-colonnes { grid-template-columns: 1fr; } }
.gm-sous { margin: 0 0 0.45rem !important; font-size: 0.7rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; color: var(--vp-c-text-2); }
.gm-criteres, .gm-gravites { display: grid; gap: 0.35rem; margin: 0 !important; padding: 0 !important; list-style: none; }
.gm-criteres li {
  display: flex;
  gap: 0.55rem;
  margin: 0 !important;
  padding: 0.45rem 0.6rem;
  border-radius: 0.6rem;
  background: var(--vp-c-bg);
  font-size: 0.82rem;
  line-height: 1.4;
}
.gm-criteres small { color: var(--vp-c-text-2); font-size: 0.72rem; }
.gm-q { display: block; color: var(--vp-c-text-2); font-size: 0.78rem; }
.gm-lettre {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 1.9rem;
  height: 1.9rem;
  border-radius: 0.5rem;
  background: var(--vp-c-brand-1);
  color: #fff;
  font-weight: 800;
}
.gm-gravites li {
  display: grid;
  gap: 0.1rem;
  margin: 0 !important;
  padding: 0.5rem 0.65rem;
  border-left: 5px solid var(--g);
  border-radius: 0.5rem;
  background: var(--f);
  font-size: 0.8rem;
  line-height: 1.4;
}
.gm-gravites small { color: var(--vp-c-text-2); font-size: 0.72rem; }
.gm-gravites .is-bloquant { --g: var(--vp-c-red-1); --f: var(--vp-c-red-soft); }
.gm-gravites .is-genant { --g: var(--vp-c-yellow-1); --f: var(--vp-c-yellow-soft); }
.gm-gravites .is-mineur { --g: var(--vp-c-text-3); --f: var(--vp-c-default-soft); }

.gm-colonnes + .gm-sous { margin-top: 1rem !important; }
.gm-formule { display: flex; flex-wrap: wrap; gap: 0.3rem; align-items: center; margin-bottom: 0.6rem; }
.gm-bloc { padding: 0.3rem 0.7rem; border: 1px solid var(--vp-c-divider); border-radius: 0.5rem; background: var(--vp-c-bg); font-size: 0.82rem; font-weight: 700; }
.gm-bloc.is-grille { border-color: var(--vp-c-brand-1); background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); }
.gm-plus { font-weight: 800; color: var(--vp-c-text-2); }
.gm-exemple { display: grid; grid-template-columns: minmax(0, 1fr) auto minmax(0, 2fr); gap: 0.6rem; align-items: center; }
@media (max-width: 640px) { .gm-exemple { grid-template-columns: 1fr; } .gm-fleche { transform: rotate(90deg); justify-self: center; } }
.gm-exemple p { margin: 0 !important; padding: 0.55rem 0.7rem; border-radius: 0.55rem; font-size: 0.84rem; line-height: 1.45 !important; }
.gm-avant { background: var(--vp-c-default-soft); font-style: italic; text-decoration: line-through; text-decoration-color: var(--vp-c-red-1); }
.gm-apres { background: var(--vp-c-green-soft); }
.gm-fleche { font-size: 1.4rem; font-weight: 800; color: var(--vp-c-text-2); }
.gm-etiquette { display: inline-block; margin-left: 0.3rem; padding: 0.05rem 0.5rem; border-radius: 999px; background: var(--vp-c-red-1); color: #fff; font-size: 0.72rem; font-weight: 700; }
</style>
