<script setup lang="ts">
// Séance 11, étape 3 : les situations que personne n'a prévues (plan de cours, semaine 11).
// Trois familles d'imprévus, chacune branchée sur une étape du parcours de la boulangerie
// (même parcours qu'à l'étape 1), avec la décision de la propriétaire et le nouveau récit.
const CHEMIN = ["Voit le menu", "Choisit son pain", "Paie d'avance", "Reçoit la confirmation", "Donne son nom", "Repart avec son sac"];

type Branche = { famille: string; symbole: string; etape: number; etsi: string; decision: string; recit: string };

const BRANCHES: Branche[] = [
  {
    famille: "La personne change d'idée",
    symbole: "↩",
    etape: 3,
    etsi: "Et si la cliente veut annuler vendredi soir ?",
    decision: "« Jusqu'à vendredi midi, je rembourse. Après, le pain est cuit. »",
    recit: "En tant que cliente, je veux annuler ma commande jusqu'à vendredi midi, afin d'être remboursée si mes plans changent.",
  },
  {
    famille: "L'entreprise change le plan",
    symbole: "⛈",
    etape: 6,
    etsi: "Et si le four brise samedi matin ?",
    decision: "« Je préviens tout le monde avant 7 h et je rembourse. »",
    recit: "En tant que propriétaire, je veux prévenir d'un coup les clientes du samedi, afin qu'aucune ne se déplace pour rien.",
  },
  {
    famille: "Quelque chose bloque",
    symbole: "⛔",
    etape: 2,
    etsi: "Et si le pain aux olives est épuisé ?",
    decision: "« J'en fais 40. Au 41e, on propose un autre pain. »",
    recit: "En tant que cliente, je veux voir qu'un pain est épuisé avant de payer, afin d'en choisir un autre.",
  },
];
</script>

<template>
  <figure class="fig7 es">
    <ol class="es-chemin">
      <li v-for="(e, i) in CHEMIN" :key="i" :class="{ 'is-branche': BRANCHES.some((b) => b.etape === i + 1) }">
        <span>{{ i + 1 }}</span>{{ e }}
      </li>
    </ol>
    <div class="es-grille">
      <article v-for="b in BRANCHES" :key="b.famille" class="es-carte">
        <header class="es-tete">
          <span class="es-symbole" aria-hidden="true">{{ b.symbole }}</span>
          <span><strong>{{ b.famille }}</strong><small>branché sur l'étape {{ b.etape }}</small></span>
        </header>
        <p class="es-etsi">{{ b.etsi }}</p>
        <p class="es-decision"><span class="es-etiq">La propriétaire</span>{{ b.decision }}</p>
        <p class="es-recit"><span class="es-etiq">Nouveau récit</span>{{ b.recit }}</p>
      </article>
    </div>
    <figcaption>
      <strong>À chaque étape, demandez « Et si… ? » trois fois</strong> : si la personne change d'idée, si l'entreprise
      change le plan, si quelque chose bloque. La règle du jeu ne s'invente pas : elle vient du client. S'il ne l'a pas
      encore donnée, c'est une question <em>à éclaircir</em>.
    </figcaption>
  </figure>
</template>

<style scoped>
.es-chemin {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  margin: 0 0 0.7rem !important;
  padding: 0 !important;
  list-style: none;
}
.es-chemin li {
  display: inline-flex;
  gap: 0.35rem;
  align-items: center;
  margin: 0 !important;
  padding: 0.2rem 0.6rem 0.2rem 0.25rem;
  border: 1px solid var(--vp-c-green-2);
  border-radius: 999px;
  background: var(--vp-c-bg);
  font-size: 0.75rem;
}
.es-chemin li span {
  display: grid;
  place-items: center;
  width: 1.25rem;
  height: 1.25rem;
  border-radius: 50%;
  background: var(--vp-c-default-soft);
  font-weight: 800;
  font-size: 0.68rem;
}
.es-chemin li.is-branche { border: 2px solid var(--vp-c-yellow-1); font-weight: 600; }
.es-chemin li.is-branche span { background: var(--vp-c-yellow-soft); color: var(--vp-c-yellow-1); }
.es-grille { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 0.55rem; }
.es-carte {
  display: grid;
  gap: 0.4rem;
  align-content: start;
  padding: 0.7rem;
  border-top: 4px solid var(--vp-c-yellow-1);
  border-radius: 0.75rem;
  background: var(--vp-c-bg);
  font-size: 0.8rem;
}
.es-carte p { margin: 0 !important; line-height: 1.45 !important; }
.es-tete { display: flex; gap: 0.5rem; align-items: center; }
.es-tete small { display: block; color: var(--vp-c-text-2); font-size: 0.72rem; }
.es-symbole {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 2rem;
  height: 2rem;
  border-radius: 0.55rem;
  background: var(--vp-c-yellow-soft);
  font-size: 1.05rem;
}
.es-etsi { font-weight: 700; font-size: 0.88rem; }
.es-decision, .es-recit { display: grid; gap: 0.1rem; padding: 0.35rem 0.5rem; border-radius: 0.45rem; }
.es-decision { background: var(--vp-c-default-soft); font-style: italic; }
.es-recit { background: var(--vp-c-green-soft); }
.es-etiq { font-style: normal; font-size: 0.66rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; color: var(--vp-c-text-2); }
</style>
