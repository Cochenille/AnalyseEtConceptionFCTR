<script setup lang="ts">
// Séance 11, étape 1 : le parcours d'une cliente de la boulangerie (séances 8 à 10),
// étape par étape, avec le récit qui couvre chaque étape. Deux étapes n'ont aucun récit :
// ce sont les trous du chemin. Un récit hors du chemin principal peut attendre (séance 12).
type Etape = { geste: string; ou: string; recit?: string };

const ETAPES: Etape[] = [
  { geste: "Voit le menu de la semaine", ou: "Site", recit: "U1 · voir le menu de la semaine" },
  { geste: "Choisit son pain et le samedi", ou: "Site", recit: "U2 · réserver mon pain du samedi" },
  { geste: "Paie d'avance", ou: "Site", recit: "U3 · payer d'avance" },
  { geste: "Reçoit une confirmation", ou: "Courriel" },
  { geste: "Donne son nom au comptoir", ou: "Boulangerie" },
  { geste: "Repart avec son sac", ou: "Boulangerie", recit: "U3 · « sans faire la file »" },
];
</script>

<template>
  <figure class="fig7 fp">
    <p class="fp-but"><span class="fp-pastille">Qui ?</span> Une cliente pressée · <span class="fp-pastille">But ?</span> Repartir samedi avec son pain aux olives</p>
    <ol class="fp-chemin">
      <li v-for="(e, i) in ETAPES" :key="i" class="fp-etape" :class="{ 'is-trou': !e.recit }">
        <span class="fp-num">{{ i + 1 }}</span>
        <strong class="fp-geste">{{ e.geste }}</strong>
        <span class="fp-ou">{{ e.ou }}</span>
        <span class="fp-recit">{{ e.recit ?? "Aucun récit !" }}</span>
      </li>
    </ol>
    <div class="fp-bas">
      <p class="fp-note is-trou"><strong>2 trous.</strong> Que dit le courriel ? Comment la commis trouve-t-elle le bon sac ? Personne ne l'a écrit : deux nouveaux récits.</p>
      <p class="fp-note is-hors"><strong>Hors du chemin :</strong> U7 · lire l'histoire de la boulangerie. Utile, mais la cliente arrive au bout sans lui : il peut attendre.</p>
    </div>
    <figcaption>
      <strong>Un parcours, c'est une personne, un but, et chaque action jusqu'au but.</strong> À chaque étape, on note le
      récit qui la couvre. Une étape sans récit est un trou. Les récits qui sont sur le chemin sont les plus importants.
    </figcaption>
  </figure>
</template>

<style scoped>
.fp-but { margin: 0 0 0.75rem !important; font-size: 0.85rem; display: flex; flex-wrap: wrap; gap: 0.35rem; align-items: center; }
.fp-pastille {
  padding: 0.05rem 0.5rem;
  border-radius: 999px;
  background: var(--vp-c-brand-soft);
  color: var(--vp-c-brand-1);
  font-weight: 700;
  font-size: 0.75rem;
}
.fp-chemin {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
  gap: 0.5rem;
  margin: 0 !important;
  padding: 0 !important;
  list-style: none;
  counter-reset: none;
}
.fp-etape {
  position: relative;
  display: grid;
  gap: 0.3rem;
  align-content: start;
  margin: 0 !important;
  padding: 0.6rem;
  border: 2px solid var(--vp-c-green-2);
  border-radius: 0.75rem;
  background: var(--vp-c-bg);
  font-size: 0.78rem;
  line-height: 1.35;
}
.fp-etape:not(:last-child)::after {
  content: "→";
  position: absolute;
  top: 0.55rem;
  right: -0.48rem;
  z-index: 1;
  color: var(--vp-c-text-3);
  font-weight: 800;
}
.fp-etape.is-trou { border: 2px dashed var(--vp-c-red-1); background: var(--vp-c-red-soft); }
.fp-num {
  display: grid;
  place-items: center;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 50%;
  background: var(--vp-c-default-soft);
  font-weight: 800;
  font-size: 0.75rem;
}
.fp-geste { font-size: 0.85rem; }
.fp-ou { color: var(--vp-c-text-2); font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.04em; }
.fp-recit {
  padding: 0.2rem 0.4rem;
  border-radius: 0.4rem;
  background: var(--vp-c-green-soft);
  font-weight: 600;
}
.is-trou .fp-recit { background: var(--vp-c-bg); color: var(--vp-c-red-1); }
.fp-bas { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 0.5rem; margin-top: 0.6rem; }
.fp-note { margin: 0 !important; padding: 0.5rem 0.7rem; border-radius: 0.6rem; font-size: 0.8rem; line-height: 1.45; }
.fp-note.is-trou { background: var(--vp-c-red-soft); }
.fp-note.is-hors { background: var(--vp-c-default-soft); color: var(--vp-c-text-2); }
</style>
