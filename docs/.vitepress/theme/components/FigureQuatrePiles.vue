<script setup lang="ts">
// Séance 12, étape 1 : classer les récits en quatre piles (plan de cours, semaine 12).
// Même boulangerie que dans les séances 10 et 11. La ligne du lancement sépare
// « Doit » du reste : tout ce qui est à gauche est prêt le jour où le site ouvre.
type Carte = { recit: string; note: string };
type Pile = { cle: string; nom: string; anglais: string; quand: string; cartes: Carte[] };

const PILES: Pile[] = [
  {
    cle: "doit",
    nom: "Doit",
    anglais: "Must",
    quand: "Le jour du lancement, sinon le site ne sert à rien",
    cartes: [
      { recit: "Voir les pains du samedi et leur prix", note: "Pas de plan B" },
      { recit: "Commander son pain et payer d'avance", note: "C'est la raison du projet" },
    ],
  },
  {
    cle: "devrait",
    nom: "Devrait",
    anglais: "Should",
    quand: "Bientôt après, à la deuxième étape",
    cartes: [
      { recit: "Annuler sa commande jusqu'à vendredi midi", note: "Plan B : téléphoner" },
      { recit: "Voir qu'un pain est épuisé avant de payer", note: "Plan B : la propriétaire rappelle" },
    ],
  },
  {
    cle: "pourrait",
    nom: "Pourrait",
    anglais: "Could",
    quand: "S'il reste du temps et de l'argent",
    cartes: [
      { recit: "Accumuler des points à chaque commande", note: "La carte papier marche" },
      { recit: "Commander un gâteau personnalisé", note: "Rare : 3 par mois" },
    ],
  },
  {
    cle: "pas",
    nom: "Pas cette fois",
    anglais: "Won't",
    quand: "On le dit au client, avec la raison",
    cartes: [{ recit: "Se faire livrer à la maison", note: "Pas de livreur : à revoir dans un an" }],
  },
];

const QUESTIONS = [
  { q: "Sans ce récit, le site fait-il encore ce pour quoi on le construit ?", r: "Non → Doit" },
  { q: "En attendant, y a-t-il un plan B ? Le téléphone, Interac, le papier…", r: "Oui → Devrait ou Pourrait" },
  { q: "Le client a-t-il déjà tranché ?", r: "Sa décision passe avant notre avis" },
];
</script>

<template>
  <figure class="fig7 qp">
    <div class="qp-piles">
      <section v-for="(p, i) in PILES" :key="p.cle" class="qp-pile" :class="'is-' + p.cle">
        <header class="qp-tete">
          <strong>{{ p.nom }}</strong>
          <small>{{ p.anglais }}</small>
        </header>
        <p class="qp-quand">{{ p.quand }}</p>
        <ul class="qp-cartes">
          <li v-for="c in p.cartes" :key="c.recit" class="qp-carte">
            <span>{{ c.recit }}</span>
            <small>{{ c.note }}</small>
          </li>
        </ul>
        <span v-if="i === 0" class="qp-ligne" aria-hidden="true"><span>La ligne du lancement</span></span>
      </section>
    </div>

    <ol class="qp-questions">
      <li v-for="(x, i) in QUESTIONS" :key="i">
        <span class="qp-num">{{ i + 1 }}</span>
        <span>{{ x.q }}<strong>{{ x.r }}</strong></span>
      </li>
    </ol>

    <figcaption>
      <strong>La boulangerie ouvre sa commande en ligne le 1<sup>er</sup> avril.</strong> Tout ce qui est à gauche de la
      ligne doit être prêt ce jour-là. Le reste n'est pas abandonné : il a une date plus tard, ou une raison. Les
      noms anglais (<em>Must, Should, Could, Won't</em>) donnent la méthode MoSCoW, que vous verrez souvent en entreprise.
    </figcaption>
  </figure>
</template>

<style scoped>
.qp-piles {
  display: grid;
  margin-top: 1.1rem;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.6rem;
}
@media (max-width: 720px) {
  .qp-piles { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .qp-ligne { display: none !important; }
}
.qp-pile {
  position: relative;
  display: grid;
  gap: 0.45rem;
  align-content: start;
  padding: 0.65rem;
  border-top: 5px solid var(--pile);
  border-radius: 0.75rem;
  background: var(--vp-c-bg);
}
.qp-pile.is-doit { --pile: var(--vp-c-green-1); --fond: var(--vp-c-green-soft); }
.qp-pile.is-devrait { --pile: var(--vp-c-indigo-1); --fond: var(--vp-c-indigo-soft); }
.qp-pile.is-pourrait { --pile: var(--vp-c-yellow-1); --fond: var(--vp-c-yellow-soft); }
.qp-pile.is-pas { --pile: var(--vp-c-text-3); --fond: var(--vp-c-default-soft); }
.qp-tete { display: flex; justify-content: space-between; align-items: baseline; gap: 0.3rem; }
.qp-tete strong { font-size: 1rem; }
.qp-tete small { color: var(--vp-c-text-2); font-size: 0.7rem; font-style: italic; }
.qp-quand { margin: 0 !important; font-size: 0.74rem; line-height: 1.35 !important; color: var(--vp-c-text-2); }
.qp-cartes { display: grid; gap: 0.35rem; margin: 0 !important; padding: 0 !important; list-style: none; }
.qp-carte {
  display: grid;
  gap: 0.15rem;
  margin: 0 !important;
  padding: 0.4rem 0.5rem;
  border-left: 3px solid var(--pile);
  border-radius: 0.4rem;
  background: var(--fond);
  font-size: 0.78rem;
  line-height: 1.35;
}
.qp-carte small { color: var(--vp-c-text-2); font-size: 0.7rem; }
.qp-ligne {
  position: absolute;
  top: -0.4rem;
  bottom: -0.4rem;
  right: -0.42rem;
  width: 0;
  border-right: 3px dashed var(--vp-c-red-1);
}
.qp-ligne span {
  position: absolute;
  top: -1.25rem;
  left: 0;
  transform: translateX(-50%);
  padding: 0.1rem 0.5rem;
  border-radius: 999px;
  background: var(--vp-c-red-1);
  color: #fff;
  font-size: 0.66rem;
  font-weight: 700;
  white-space: nowrap;
}
.qp-questions {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 0.5rem;
  margin: 0.9rem 0 0 !important;
  padding: 0 !important;
  list-style: none;
}
.qp-questions li {
  display: flex;
  gap: 0.5rem;
  margin: 0 !important;
  padding: 0.5rem 0.6rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.6rem;
  background: var(--vp-c-bg);
  font-size: 0.8rem;
  line-height: 1.4;
}
.qp-questions strong { display: block; margin-top: 0.2rem; color: var(--vp-c-brand-1); }
.qp-num {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 50%;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 800;
  font-size: 0.75rem;
}
</style>
