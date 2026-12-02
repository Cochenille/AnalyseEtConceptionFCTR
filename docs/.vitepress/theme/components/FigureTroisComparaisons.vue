<script setup lang="ts">
// Séance 10, retour sur le Lab 08 : les trois comparaisons du devis de démonstration.
// Une barre (nos coûts) et un ou deux repères (le budget, ce qu'elle paie aujourd'hui, son plafond).
// Chaque panneau a sa propre échelle : on compare la barre à son repère, pas les panneaux entre eux.
type Repere = { valeur: number; nom: string };
type Panneau = {
  titre: string;
  quoi: string;
  valeur: number;
  reperes: Repere[];
  max: number;
  verdict: string;
  ok: boolean;
};

const PANNEAUX: Panneau[] = [
  {
    titre: "Les coûts uniques",
    quoi: "construction + forfait de mots",
    valeur: 12008,
    reperes: [
      { valeur: 8000, nom: "Budget : 8 000 $" },
      { valeur: 13000, nom: "Avec la subvention : 13 000 $" },
    ],
    max: 14000,
    verdict: "4 008 $ de trop sans la subvention; ça entre si la MRC dit oui.",
    ok: false,
  },
  {
    titre: "Les coûts annuels",
    quoi: "abonnements, commission, domaine, entretien",
    valeur: 5566,
    reperes: [{ valeur: 337, nom: "Aujourd'hui : 337 $" }],
    max: 6000,
    verdict: "5 229 $ de plus chaque année : c'est le vrai choc pour Mélanie.",
    ok: false,
  },
  {
    titre: "Les abonnements seulement",
    quoi: "Bókun + Simple Waiver + Wix",
    valeur: 2001,
    reperes: [{ valeur: 1500, nom: "Son plafond : 1 500 $" }],
    max: 2400,
    verdict: "501 $ au-dessus du plafond : à lui dire, ou à régler en 6.4.",
    ok: false,
  },
];

const dollars = (n: number) => n.toLocaleString("fr-CA") + " $";
const pct = (n: number, max: number) => `${Math.min(100, (n / max) * 100)}%`;
</script>

<template>
  <figure class="fig7 tc">
    <div v-for="p in PANNEAUX" :key="p.titre" class="tc-panneau">
      <div class="tc-tete">
        <strong>{{ p.titre }}</strong>
        <span class="tc-quoi">{{ p.quoi }}</span>
      </div>
      <div class="tc-piste" :title="`${p.titre} : ${dollars(p.valeur)}`">
        <div class="tc-barre" :style="{ width: pct(p.valeur, p.max) }">
          <span class="tc-valeur">{{ dollars(p.valeur) }}</span>
        </div>
        <div
          v-for="(r, i) in p.reperes"
          :key="r.nom"
          class="tc-repere"
          :class="{ 'is-bas': i % 2 === 1, 'is-debut': r.valeur / p.max < 0.4 }"
          :style="{ left: pct(r.valeur, p.max) }"
          :title="r.nom"
        >
          <span class="tc-repere-nom">{{ r.nom }}</span>
        </div>
      </div>
      <p class="tc-verdict">{{ p.verdict }}</p>
    </div>
    <figcaption>
      <strong>Chaque budget se compare à une sorte de coût.</strong> La barre, ce sont les coûts du devis de
      démonstration; le trait, ce à quoi on les compare. Chaque rangée a sa propre échelle. On ne compare jamais le
      total sur trois ans (28 706 $) au budget de 8 000 $ : ce ne sont pas les mêmes choses.
    </figcaption>
  </figure>
</template>

<style scoped>
.tc-panneau { display: grid; gap: 0.35rem; padding: 0.7rem 0 0.9rem; border-bottom: 1px dashed var(--vp-c-divider); }
.tc-panneau:last-of-type { border-bottom: none; }
.tc-tete { display: flex; flex-wrap: wrap; gap: 0.2rem 0.6rem; align-items: baseline; font-size: 0.9rem; }
.tc-quoi { font-size: 0.78rem; color: var(--vp-c-text-2); }
.tc-piste {
  position: relative;
  height: 2.1rem;
  margin: 0.2rem 0 1.5rem;
  border-radius: 0.3rem;
  background: var(--vp-c-default-soft);
}
.tc-barre {
  height: 100%;
  border-radius: 0 0.3rem 0.3rem 0;
  background: var(--vp-c-brand-1);
  display: flex;
  align-items: center;
  justify-content: flex-end;
  min-width: 5.5rem;
}
.tc-valeur { padding: 0 0.5rem; color: var(--vp-c-white); font-weight: 700; font-size: 0.85rem; white-space: nowrap; }
.tc-repere {
  position: absolute;
  top: -0.3rem;
  bottom: -0.3rem;
  width: 3px;
  margin-left: -1.5px;
  border-radius: 2px;
  background: var(--vp-c-text-1);
}
.tc-repere-nom {
  position: absolute;
  top: calc(100% + 0.15rem);
  left: 50%;
  transform: translateX(calc(-100% + 2px));
  font-size: 0.72rem;
  font-weight: 600;
  white-space: nowrap;
  color: var(--vp-c-text-1);
}
.tc-repere.is-debut .tc-repere-nom { transform: translateX(-2px); }
.tc-repere.is-bas { bottom: -1.4rem; }
.tc-repere.is-bas .tc-repere-nom { top: calc(100% + 0.1rem); }
.tc-panneau:has(.is-bas) .tc-piste { margin-bottom: 2.7rem; }
.tc-verdict { margin: 0 !important; font-size: 0.82rem; }
@media (max-width: 640px) {
  .tc-repere-nom { font-size: 0.65rem; }
}
</style>
