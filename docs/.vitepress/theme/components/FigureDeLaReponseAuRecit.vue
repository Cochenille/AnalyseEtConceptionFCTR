<script setup lang="ts">
// Séance 10, étape 2 : d'une réponse de Mélanie (compte rendu, liste D) à un ou plusieurs récits,
// chacun avec son critère d'acceptation. Une réponse peut donner des récits pour des personnes différentes.
type Recit = { qui: string; quoi: string; pourquoi: string; verif: string };
type Exemple = { code: string; reponse: string; recits: Recit[] };

const EXEMPLES: Exemple[] = [
  {
    code: "D",
    reponse:
      "Quand c'est nous autres qui annulent, c'est le client qui choisit : on le rembourse au complet, ou on le change de date. Pis je veux être capable de texter tout le monde du départ en même temps.",
    recits: [
      {
        qui: "préposée à l'accueil",
        quoi: "prévenir d'un seul coup tous les clients d'un départ annulé",
        pourquoi: "ne plus passer l'après-midi au téléphone un jour d'orage",
        verif: "les 12 clients d'un départ reçoivent un texto moins de 5 minutes après l'annulation.",
      },
      {
        qui: "parent dont la sortie est annulée",
        quoi: "choisir moi-même entre le remboursement et un autre départ",
        pourquoi: "ne pas attendre qu'on me rappelle",
        verif: "le choix se fait à partir du texto reçu, sans appeler.",
      },
    ],
  },
  {
    code: "D",
    reponse: "Un parent, faut qu'il puisse signer pour tous ses enfants en même temps. Les jeunes, c'est à peu près le quart de notre monde.",
    recits: [
      {
        qui: "parent",
        quoi: "signer une seule fois la décharge pour tous mes enfants",
        pourquoi: "ne pas remplir trois fois les mêmes informations",
        verif: "une signature couvre les trois enfants inscrits à la réservation.",
      },
    ],
  },
];
</script>

<template>
  <figure class="fig7 rr">
    <div v-for="(e, i) in EXEMPLES" :key="i" class="rr-ligne">
      <div class="rr-reponse">
        <span class="rr-source">Ce que Mélanie a dit · <b>{{ e.code }}</b> au compte rendu</span>
        <p>« {{ e.reponse }} »</p>
      </div>
      <span class="rr-fleche" aria-hidden="true">→</span>
      <div class="rr-recits">
        <div v-for="(r, j) in e.recits" :key="j" class="rr-recit">
          <p class="rr-phrase">
            <span class="is-qui"><b>En tant que</b> {{ r.qui }},</span>
            <span class="is-quoi"><b>je veux</b> {{ r.quoi }},</span>
            <span class="is-pourquoi"><b>afin de</b> {{ r.pourquoi }}.</span>
          </p>
          <p class="rr-verif"><span>✓ Critère d'acceptation :</span> {{ r.verif }}</p>
        </div>
      </div>
    </div>
    <figcaption>
      <strong>Une réponse, un ou plusieurs récits, une personne chacun.</strong> La décision de Mélanie (le texto, le
      choix laissé au client) ne disparaît pas : elle passe dans le critère d'acceptation. C'est là qu'on voit si le site
      fait vraiment ce qu'elle a décidé.
    </figcaption>
  </figure>
</template>

<style scoped>
.rr { --c-qui: var(--vp-c-brand-1); --s-qui: var(--vp-c-brand-soft);
      --c-quoi: var(--vp-c-purple-1); --s-quoi: var(--vp-c-purple-soft);
      --c-pourquoi: var(--vp-c-green-1); --s-pourquoi: var(--vp-c-green-soft); }
.is-qui { --c: var(--c-qui); --s: var(--s-qui); }
.is-quoi { --c: var(--c-quoi); --s: var(--s-quoi); }
.is-pourquoi { --c: var(--c-pourquoi); --s: var(--s-pourquoi); }

.rr-ligne {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1.5fr);
  gap: 0.6rem;
  align-items: center;
  margin-bottom: 0.9rem;
}
.rr-reponse {
  padding: 0.65rem 0.75rem;
  border-radius: 0.2rem 0.9rem 0.9rem 0.9rem;
  background: var(--vp-c-yellow-soft);
  font-size: 0.85rem;
  line-height: 1.45;
}
.rr-reponse p { margin: 0.25rem 0 0 !important; font-style: italic; }
.rr-source { font-size: 0.68rem; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; color: var(--vp-c-text-2); }
.rr-source b { color: var(--vp-c-yellow-1); }
.rr-fleche { font-size: 1.6rem; font-weight: 700; color: var(--vp-c-text-3); }
.rr-recits { display: grid; gap: 0.45rem; }
.rr-recit { padding: 0.55rem 0.7rem; border-radius: 0.6rem; background: var(--vp-c-bg); }
.rr-phrase { margin: 0 !important; line-height: 1.9; font-size: 0.86rem; }
.rr-phrase span {
  padding: 0.1rem 0.3rem;
  border-radius: 0.3rem;
  background: var(--s);
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}
.rr-phrase b { color: var(--c); }
.rr-verif {
  margin: 0.35rem 0 0 !important;
  padding-top: 0.35rem;
  border-top: 1px dashed var(--vp-c-divider);
  font-size: 0.8rem;
}
.rr-verif span { font-weight: 700; color: var(--vp-c-green-1); }
@media (max-width: 640px) {
  .rr-ligne { grid-template-columns: 1fr; }
  .rr-fleche { transform: rotate(90deg); justify-self: center; }
}
</style>
