<script setup lang="ts">
// Séance 12, activité 1 : la ligne du 1er mars.
// Douze récits d'Aventure Saint-Maurice, chacun avec des heures de démonstration.
// L'équipe place chaque récit dans une pile; la jauge montre si le « Doit » entre
// dans 8 000 $ (106 h à 75 $) et ce qui entre avec la subvention (13 000 $, 173 h).
// Les réponses s'appuient sur les décisions de Mélanie (rencontre du 25 novembre).
import { computed, onMounted, reactive, ref, watch } from "vue";
import BoutonCopier from "./BoutonCopier.vue";

type Pile = "doit" | "devrait" | "pourrait" | "pas";

const PILES: Record<Pile, { nom: string; court: string }> = {
  doit: { nom: "Doit", court: "1er mars" },
  devrait: { nom: "Devrait", court: "avant le 1er juin" },
  pourrait: { nom: "Pourrait", court: "si on a le temps" },
  pas: { nom: "Pas cette fois", court: "on dit pourquoi" },
};

type Recit = { qui: string; veut: string; heures: number; attendu: Pile; pourquoi: string };

const RECITS: Recit[] = [
  { qui: "Touriste", veut: "réserver et payer une activité en ligne, sur mon téléphone", heures: 30, attendu: "doit", pourquoi: "« Le 1er mars, absolument : réserver et payer en ligne. » C'est la raison du projet." },
  { qui: "Gérante", veut: "que les places se mettent à jour toutes seules avec Viator", heures: 16, attendu: "doit", pourquoi: "« …les places à jour avec Viator. » Sans ça, les doubles réservations recommencent dès mars." },
  { qui: "Touriste anglophone", veut: "réserver en anglais, du début à la fin", heures: 18, attendu: "doit", pourquoi: "« …en français et en anglais. » Les Américains de Viator sont 12 % des réservations." },
  { qui: "Préposée à l'accueil", veut: "entrer une réservation dans l'outil pendant l'appel", heures: 6, attendu: "doit", pourquoi: "« Plus rien dans l'Excel. » Si le téléphone reste dans l'Excel, les places affichées en ligne sont fausses." },
  { qui: "Personne qui utilise un lecteur d'écran", veut: "réserver le kayak adapté en ligne", heures: 8, attendu: "doit", pourquoi: "« Le kayak adapté doit se réserver en ligne comme les autres. » Réserver en ligne, c'est pour tout le monde, et le programme d'aide l'exige." },
  { qui: "Parent", veut: "signer en ligne la décharge pour mes enfants", heures: 20, attendu: "devrait", pourquoi: "« Avant le 1er juin : la décharge. » Les premiers clients arrivent le 1er juin. Ceux qui réservent en mars reçoivent le lien plus tard." },
  { qui: "Préposée à l'accueil", veut: "prévenir tout un départ par texto un jour d'orage", heures: 10, attendu: "devrait", pourquoi: "Pas d'orage avant l'ouverture, le 1er juin. En attendant, le plan B reste le téléphone." },
  { qui: "Grand-parent", veut: "acheter une carte-cadeau de 50 $, 100 $ ou 150 $", heures: 12, attendu: "devrait", pourquoi: "« Pour la fête des Mères, ce serait bien. » Prête au début mai, à la deuxième étape." },
  { qui: "Touriste", veut: "m'inscrire sur la liste d'attente d'un départ complet de via ferrata", heures: 14, attendu: "pourrait", pourquoi: "« Si c'est compliqué, ça peut attendre la deuxième année. »" },
  { qui: "Famille", veut: "payer en un seul paiement le prêt-à-camper et la via ferrata", heures: 12, attendu: "pourrait", pourquoi: "« Un seul paiement, ce serait bien. Deux paiements, c'est acceptable. » Le plan B existe déjà." },
  { qui: "Responsable de groupe", veut: "payer le dépôt de 30 % en ligne", heures: 10, attendu: "pourrait", pourquoi: "« Ce serait le rêve, mais pas pour mars. Interac, ça marche. »" },
  { qui: "Guide", veut: "voir le niveau de la rivière en direct dans une application", heures: 40, attendu: "pas", pourquoi: "Personne ne l'a demandé, et le réseau est faible au quai. On l'écrit dans ce qu'on ne propose pas (évaluation 2, section 4.2)." },
];

const MAX = 200;
const H_8000 = Math.floor(8000 / 75); // 106 h
const H_13000 = Math.floor(13000 / 75); // 173 h

const props = withDefaults(defineProps<{ storageKey?: string }>(), {
  storageKey: "seance12-ligne-premier-mars",
});

const choix = reactive<Record<number, Pile | "">>(Object.fromEntries(RECITS.map((_, i) => [i, ""])));
const verifie = ref(false);

function heures(p: Pile) {
  return RECITS.reduce((s, r, i) => s + (choix[i] === p ? r.heures : 0), 0);
}
const hDoit = computed(() => heures("doit"));
const hDevrait = computed(() => heures("devrait"));
const hPourrait = computed(() => heures("pourrait"));
const nbRepondus = computed(() => RECITS.filter((_, i) => choix[i]).length);
const nbBons = computed(() => RECITS.filter((r, i) => choix[i] === r.attendu).length);
const doitEntre = computed(() => hDoit.value <= H_8000);

const largeur = (h: number) => `${(Math.min(h, MAX) / MAX) * 100}%`;
const position = (h: number) => `${(h / MAX) * 100}%`;

function etat(r: Recit, i: number, p: Pile) {
  if (!verifie.value) return choix[i] === p ? "is-choisi" : "";
  if (p === r.attendu) return choix[i] === p ? "is-bon" : "is-attendu";
  return choix[i] === p ? "is-mauvais" : "";
}

function bilan() {
  return doitEntre.value
    ? `Notre « Doit » : ${hDoit.value} h. Il entre dans 8 000 $ (${H_8000} h) : il reste ${H_8000 - hDoit.value} h.`
    : `Notre « Doit » : ${hDoit.value} h. Il dépasse 8 000 $ (${H_8000} h) de ${hDoit.value - H_8000} h.`;
}

function texteReponses() {
  const l = ["Séance 12 — Activité 1 : la ligne du 1er mars", ""];
  RECITS.forEach((r, i) => {
    const c = choix[i];
    l.push(`${i + 1}. ${r.qui} : ${r.veut} (${r.heures} h) — notre pile : ${c ? PILES[c].nom : "—"}`);
    if (verifie.value) l.push(`   Correction : ${PILES[r.attendu].nom}. ${r.pourquoi}`);
  });
  l.push("", bilan(), `Doit + Devrait : ${hDoit.value + hDevrait.value} h · Doit + Devrait + Pourrait : ${hDoit.value + hDevrait.value + hPourrait.value} h (13 000 $ = ${H_13000} h)`);
  return l.join("\n");
}

function htmlReponses() {
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const lignes = RECITS.map((r, i) => {
    const c = choix[i];
    const corr = verifie.value ? `<td>${PILES[r.attendu].nom}. ${esc(r.pourquoi)}</td>` : "";
    return `<tr><td>${i + 1}</td><td>${esc(r.qui)} : ${esc(r.veut)}</td><td>${r.heures} h</td><td>${c ? PILES[c].nom : "—"}</td>${corr}</tr>`;
  }).join("");
  const tete = `<tr><th>#</th><th>Récit</th><th>Heures</th><th>Notre pile</th>${verifie.value ? "<th>Correction</th>" : ""}</tr>`;
  return `<p><strong>Séance 12 — Activité 1 : la ligne du 1er mars</strong></p><table border="1" cellpadding="4">${tete}${lignes}</table><p>${esc(bilan())}</p>`;
}

function reinitialiser() {
  if (!confirm("Effacer vos réponses ?")) return;
  RECITS.forEach((_, i) => (choix[i] = ""));
  verifie.value = false;
}

onMounted(() => {
  try {
    const data = JSON.parse(localStorage.getItem(props.storageKey) ?? "null");
    if (!data) return;
    RECITS.forEach((_, i) => {
      const v = data.choix?.[i];
      choix[i] = v in PILES ? v : "";
    });
    verifie.value = data.verifie === true;
  } catch {
    /* stockage indisponible : on part de réponses vides */
  }
});

watch([choix, verifie], () => {
  try {
    localStorage.setItem(props.storageKey, JSON.stringify({ choix, verifie: verifie.value }));
  } catch {
    /* stockage indisponible : rien à faire */
  }
});
</script>

<template>
  <section class="lp">
    <div class="lp-jauge-bloc">
      <div class="lp-chiffres">
        <span class="lp-gros" :class="doitEntre ? 'is-ok' : 'is-trop'">{{ hDoit }} h</span>
        <span>dans « Doit »<br /><small>{{ doitEntre ? `il reste ${H_8000 - hDoit} h avec 8 000 $` : `${hDoit - H_8000} h de trop pour 8 000 $` }}</small></span>
      </div>
      <div class="lp-jauge" role="img" :aria-label="bilan()">
        <span class="lp-seg is-doit" :style="{ width: largeur(hDoit) }" />
        <span class="lp-seg is-devrait" :style="{ width: largeur(hDevrait) }" />
        <span class="lp-seg is-pourrait" :style="{ width: largeur(hPourrait) }" />
        <span class="lp-repere" :style="{ left: position(H_8000) }"><span>8 000 $ · {{ H_8000 }} h</span></span>
        <span class="lp-repere is-sub" :style="{ left: position(H_13000) }"><span>13 000 $ · {{ H_13000 }} h</span></span>
      </div>
      <p class="lp-legende">
        <span><i class="is-doit" />Doit</span>
        <span><i class="is-devrait" />Devrait</span>
        <span><i class="is-pourrait" />Pourrait</span>
        <span class="lp-note">Heures de démonstration, pas celles de votre estimation. À 75 $ de l'heure.</span>
      </p>
    </div>

    <ol class="lp-liste">
      <li v-for="(r, i) in RECITS" :key="i" class="lp-ligne" :class="choix[i] ? 'pile-' + choix[i] : ''">
        <div class="lp-recit">
          <span class="lp-num">{{ i + 1 }}</span>
          <span><strong>{{ r.qui }}</strong> : je veux {{ r.veut }}</span>
          <span class="lp-h">{{ r.heures }} h</span>
        </div>
        <span class="lp-choix" role="radiogroup" :aria-label="'Pile du récit ' + (i + 1)">
          <label v-for="(p, k) in PILES" :key="k" class="lp-pastille" :class="[etat(r, i, k as Pile), 'p-' + k]">
            <input v-model="choix[i]" type="radio" :name="'lp-' + i" :value="k" class="lp-radio" />
            {{ p.nom }}
          </label>
        </span>
        <span v-if="verifie" class="lp-pourquoi"><strong>{{ PILES[r.attendu].nom }}.</strong> {{ r.pourquoi }}</span>
      </li>
    </ol>

    <div class="lp-boutons">
      <span class="lp-compte">{{ nbRepondus }} sur {{ RECITS.length }} récits classés</span>
      <button type="button" class="lp-action is-principal" @click="verifie = true">Vérifier</button>
      <span v-if="verifie" class="lp-compte">Comme Mélanie : {{ nbBons }} sur {{ RECITS.length }}.</span>
    </div>

    <p class="lp-rappel">Vos réponses restent dans ce navigateur, mais elles peuvent disparaître si la cache est vidée. <strong>Copiez-les dans vos notes</strong> : la partie 1 du Lab 12 vous demande de classer votre propre liste de la même façon.</p>
    <div class="lp-pied">
      <BoutonCopier :texte="texteReponses" :html="htmlReponses" />
      <button type="button" class="lp-action" @click="reinitialiser">Recommencer</button>
    </div>
  </section>
</template>

<style scoped>
.lp {
  margin: 1.25rem 0 1.75rem;
  padding: 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.9rem;
  background: var(--vp-c-bg-soft);
  font-size: 0.875rem;
  --c-doit: var(--vp-c-green-1);
  --c-devrait: var(--vp-c-indigo-1);
  --c-pourrait: var(--vp-c-yellow-1);
}
.lp-jauge-bloc {
  position: sticky;
  top: calc(var(--vp-nav-height, 64px) + 0.5rem);
  z-index: 2;
  padding: 0.7rem 0.8rem 0.5rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.75rem;
  background: var(--vp-c-bg);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.06);
}
.lp-chiffres { display: flex; gap: 0.6rem; align-items: center; line-height: 1.25; }
.lp-chiffres small { color: var(--vp-c-text-2); }
.lp-gros { min-width: 4.5rem; font-size: 1.8rem; font-weight: 800; font-variant-numeric: tabular-nums; }
.lp-gros.is-ok { color: var(--vp-c-green-1); }
.lp-gros.is-trop { color: var(--vp-c-red-1); }
.lp-jauge {
  position: relative;
  display: flex;
  height: 1.4rem;
  margin: 1.6rem 0 0.4rem;
  border-radius: 0.4rem;
  background: var(--vp-c-default-soft);
}
.lp-seg { height: 100%; transition: width 0.35s ease; }
.lp-seg:first-child { border-radius: 0.4rem 0 0 0.4rem; }
.lp-seg.is-doit { background: var(--c-doit); }
.lp-seg.is-devrait { background: var(--c-devrait); }
.lp-seg.is-pourrait { background: var(--c-pourrait); }
.lp-repere {
  position: absolute;
  top: -0.35rem;
  bottom: -0.35rem;
  width: 0;
  border-left: 3px solid var(--vp-c-red-1);
}
.lp-repere span {
  position: absolute;
  bottom: calc(100% + 0.15rem);
  left: 0;
  transform: translateX(-50%);
  padding: 0.05rem 0.4rem;
  border-radius: 999px;
  background: var(--vp-c-red-1);
  color: #fff;
  font-size: 0.66rem;
  font-weight: 700;
  white-space: nowrap;
}
.lp-repere.is-sub { border-left-style: dashed; border-left-color: var(--vp-c-text-2); }
.lp-repere.is-sub span { background: var(--vp-c-text-2); }
.lp-legende { display: flex; flex-wrap: wrap; gap: 0.3rem 0.9rem; margin: 0 !important; font-size: 0.72rem; color: var(--vp-c-text-2); }
.lp-legende i { display: inline-block; width: 0.7rem; height: 0.7rem; margin-right: 0.25rem; border-radius: 0.15rem; vertical-align: -1px; }
.lp-legende i.is-doit { background: var(--c-doit); }
.lp-legende i.is-devrait { background: var(--c-devrait); }
.lp-legende i.is-pourrait { background: var(--c-pourrait); }
.lp-note { margin-left: auto; font-style: italic; }

.lp-liste { display: grid; gap: 0.35rem; margin: 0.9rem 0 0 !important; padding: 0 !important; list-style: none; }
.lp-ligne {
  display: grid;
  gap: 0.35rem;
  margin: 0 !important;
  padding: 0.5rem 0.6rem;
  border-left: 4px solid transparent;
  border-radius: 0.6rem;
  background: var(--vp-c-bg);
  transition: border-color 0.2s;
}
.lp-ligne.pile-doit { border-left-color: var(--c-doit); }
.lp-ligne.pile-devrait { border-left-color: var(--c-devrait); }
.lp-ligne.pile-pourrait { border-left-color: var(--c-pourrait); }
.lp-ligne.pile-pas { border-left-color: var(--vp-c-text-3); }
.lp-recit { display: flex; gap: 0.5rem; align-items: center; line-height: 1.4; }
.lp-num {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 1.45rem;
  height: 1.45rem;
  border-radius: 50%;
  background: var(--vp-c-default-soft);
  font-weight: 800;
  font-size: 0.72rem;
}
.lp-h { margin-left: auto; padding: 0.05rem 0.45rem; border-radius: 999px; background: var(--vp-c-default-soft); font-size: 0.72rem; font-weight: 700; white-space: nowrap; }
.lp-choix { display: flex; flex-wrap: wrap; gap: 0.25rem; padding-left: 1.95rem; }
.lp-pastille {
  position: relative;
  padding: 0.15rem 0.6rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  font-size: 0.74rem;
  cursor: pointer;
  white-space: nowrap;
}
.lp-pastille:hover { border-color: var(--vp-c-brand-1); }
.lp-pastille:focus-within { outline: 2px solid var(--vp-c-brand-1); outline-offset: 1px; }
.lp-radio { position: absolute; opacity: 0; width: 1px; height: 1px; }
.lp-pastille.is-choisi { font-weight: 700; color: #fff; }
.lp-pastille.is-choisi.p-doit { background: var(--c-doit); border-color: var(--c-doit); }
.lp-pastille.is-choisi.p-devrait { background: var(--c-devrait); border-color: var(--c-devrait); }
.lp-pastille.is-choisi.p-pourrait { background: var(--c-pourrait); border-color: var(--c-pourrait); }
.lp-pastille.is-choisi.p-pas { background: var(--vp-c-text-2); border-color: var(--vp-c-text-2); }
.lp-pastille.is-bon { border-color: var(--vp-c-green-1); background: var(--vp-c-green-soft); font-weight: 600; }
.lp-pastille.is-mauvais { border-color: var(--vp-c-red-1); background: var(--vp-c-red-soft); text-decoration: line-through; }
.lp-pastille.is-attendu { border: 1px dashed var(--vp-c-green-1); }
.lp-pourquoi { padding: 0.3rem 0 0 1.95rem; border-top: 1px dashed var(--vp-c-divider); font-size: 0.78rem; line-height: 1.45; color: var(--vp-c-text-2); }

.lp-boutons { display: flex; flex-wrap: wrap; gap: 0.6rem; align-items: center; margin-top: 0.9rem; }
.lp-compte { font-size: 0.8rem; color: var(--vp-c-text-2); }
.lp-action { padding: 0.3rem 0.8rem; border-radius: 0.65rem; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg); font-size: 0.8rem; }
.lp-action:hover { border-color: var(--vp-c-brand-1); }
.lp-action.is-principal { border-color: var(--vp-c-brand-1); color: var(--vp-c-brand-1); font-weight: 600; }
.lp-rappel { margin: 0.75rem 0 0.6rem !important; font-size: 0.78rem; color: var(--vp-c-text-2); }
.lp-pied { display: flex; flex-wrap: wrap; gap: 0.4rem; padding-top: 0.75rem; border-top: 1px solid var(--vp-c-divider); }
@media (max-width: 640px) { .lp-note { margin-left: 0; } .lp-choix, .lp-pourquoi { padding-left: 0; } }
</style>
