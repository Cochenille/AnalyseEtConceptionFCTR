<script setup lang="ts">
// Séance 11, activité 1 : le parcours d'Isabelle (profil « parent » de la séance 10), en désordre.
// 1) remettre les huit étapes dans l'ordre (glisser, ou flèches ↑ ↓ au clavier);
// 2) trouver l'étape qui manque parmi quatre candidates.
// Les cartes de même « rang » sont interchangeables (l'ordre varie selon l'outil).
// Toutes les réponses viennent des décisions de Mélanie (rencontre du 25 novembre).
import { computed, onMounted, ref, watch } from "vue";
import BoutonCopier from "./BoutonCopier.vue";

type Carte = { cle: string; texte: string; ou: string; rang: number };

const CARTES: Carte[] = [
  { cle: "google", texte: "Cherche « kayak Mauricie » et arrive sur le site", ou: "Google", rang: 1 },
  { cle: "page", texte: "Ouvre la page de l'excursion guidée et voit le prix", ou: "Site", rang: 2 },
  { cle: "date", texte: "Choisit le samedi 10 juillet, 9 h, et voit les places qui restent", ou: "Site", rang: 3 },
  { cle: "qui", texte: "Indique 1 adulte et 2 enfants, avec leur âge", ou: "Site", rang: 3 },
  { cle: "coord", texte: "Entre son nom, son courriel et son cellulaire", ou: "Site", rang: 5 },
  { cle: "paie", texte: "Paie en ligne", ou: "Site", rang: 6 },
  { cle: "courriel", texte: "Reçoit la confirmation avec le lien de la décharge", ou: "Courriel", rang: 7 },
  { cle: "decharge", texte: "Signe une seule fois la décharge pour ses deux enfants", ou: "Téléphone", rang: 8 },
  { cle: "quai", texte: "Arrive au quai : le guide la trouve sur sa liste", ou: "Quai", rang: 9 },
];

type Candidate = { cle: string; texte: string; bonne: boolean; pourquoi: string };

const CANDIDATES: Candidate[] = [
  {
    cle: "compte",
    texte: "Crée un compte avec un mot de passe",
    bonne: false,
    pourquoi: "Mélanie : « Surtout pas! Les gens détestent ça. Un nom, un courriel et un téléphone, c'est assez. »",
  },
  {
    cle: "conditions",
    texte: "Lit les conditions : annulation à 48 h, retard de 15 min",
    bonne: true,
    pourquoi:
      "Mélanie : « Plus de 15 minutes de retard : la place est perdue. Ça doit être écrit avant de payer. » Elle va donc entre l'étape des coordonnées et le paiement. Sans elle, la première famille en retard va « chialer », avec raison.",
  },
  {
    cle: "appli",
    texte: "Télécharge l'application d'Aventure Saint-Maurice",
    bonne: false,
    pourquoi: "Mélanie : « Si le site marche bien sur téléphone, oubliez l'application. »",
  },
  {
    cle: "appel",
    texte: "Appelle Karine pour confirmer sa réservation",
    bonne: false,
    pourquoi: "C'est justement ce qu'on veut éviter : « je veux arrêter de passer mon été au téléphone ». Le courriel de confirmation suffit.",
  },
];

const props = withDefaults(defineProps<{ storageKey?: string }>(), {
  storageKey: "seance11-parcours-en-desordre",
});

// Ordre de départ mélangé, toujours le même pour que tout le groupe parle des mêmes numéros.
const DEPART = ["paie", "quai", "date", "google", "decharge", "coord", "page", "courriel", "qui"];

const ordre = ref<string[]>([...DEPART]);
const manquante = ref("");
const verifie = ref(false);
const glisse = ref<number | null>(null);
const parCle = Object.fromEntries(CARTES.map((c) => [c.cle, c])) as Record<string, Carte>;
const RANGS_ATTENDUS = CARTES.map((c) => c.rang).sort((a, b) => a - b);

const cartes = computed(() => ordre.value.map((k) => parCle[k]));
const bienPlacee = (i: number) => cartes.value[i].rang === RANGS_ATTENDUS[i];
const nbBienPlacees = computed(() => cartes.value.filter((_, i) => bienPlacee(i)).length);
const bonneCandidate = computed(() => CANDIDATES.find((c) => c.cle === manquante.value)?.bonne === true);

function deplacer(de: number, vers: number) {
  if (vers < 0 || vers >= ordre.value.length || de === vers) return;
  const copie = [...ordre.value];
  const [c] = copie.splice(de, 1);
  copie.splice(vers, 0, c);
  ordre.value = copie;
}

function surDepot(i: number) {
  if (glisse.value !== null) deplacer(glisse.value, i);
  glisse.value = null;
}

function texteReponses() {
  const l = ["Séance 11 — Activité 1 : le parcours d'Isabelle", "", "Notre ordre :"];
  cartes.value.forEach((c, i) => {
    const marque = verifie.value ? (bienPlacee(i) ? " ✓" : " ✗") : "";
    l.push(`${i + 1}. ${c.texte} (${c.ou})${marque}`);
  });
  const cand = CANDIDATES.find((c) => c.cle === manquante.value);
  l.push("", `L'étape qui manque, selon nous : ${cand ? cand.texte : "—"}`);
  if (verifie.value) {
    l.push("", "Correction :");
    l.push(...RANGS_ATTENDUS.map((_, i) => `${i + 1}. ${CARTES[i].texte}`));
    const bonne = CANDIDATES.find((c) => c.bonne)!;
    l.push(`L'étape qui manque : ${bonne.texte}. ${bonne.pourquoi}`);
  }
  return l.join("\n");
}

function reinitialiser() {
  if (!confirm("Effacer vos réponses ?")) return;
  ordre.value = [...DEPART];
  manquante.value = "";
  verifie.value = false;
}

onMounted(() => {
  try {
    const data = JSON.parse(localStorage.getItem(props.storageKey) ?? "null");
    if (!data) return;
    if (Array.isArray(data.ordre) && data.ordre.length === DEPART.length && data.ordre.every((k: string) => k in parCle)) {
      ordre.value = data.ordre;
    }
    if (CANDIDATES.some((c) => c.cle === data.manquante)) manquante.value = data.manquante;
    verifie.value = data.verifie === true;
  } catch {
    /* stockage indisponible : on part de l'ordre mélangé */
  }
});

watch([ordre, manquante, verifie], () => {
  try {
    localStorage.setItem(
      props.storageKey,
      JSON.stringify({ ordre: ordre.value, manquante: manquante.value, verifie: verifie.value }),
    );
  } catch {
    /* stockage indisponible : rien à faire */
  }
});
</script>

<template>
  <section class="pd">
    <p class="pd-but">
      <span class="pd-pastille">Qui ?</span> Isabelle, le parent de la séance 10 ·
      <span class="pd-pastille">But ?</span> Faire l'excursion guidée en kayak avec ses enfants de 8 et 11 ans
    </p>

    <div class="pd-colonnes">
      <div>
        <p class="pd-titre"><strong>1.</strong> Remettez les étapes dans l'ordre <span>(glissez une carte, ou utilisez ↑ ↓)</span></p>
        <ol class="pd-liste">
          <li
            v-for="(c, i) in cartes"
            :key="c.cle"
            class="pd-carte"
            :class="[verifie ? (bienPlacee(i) ? 'is-bon' : 'is-mauvais') : '', glisse === i ? 'is-glisse' : '']"
            draggable="true"
            @dragstart="glisse = i"
            @dragend="glisse = null"
            @dragover.prevent
            @drop.prevent="surDepot(i)"
          >
            <span class="pd-num">{{ i + 1 }}</span>
            <span class="pd-texte">{{ c.texte }}<span class="pd-ou">{{ c.ou }}</span></span>
            <span class="pd-fleches">
              <button type="button" :disabled="i === 0" :aria-label="'Monter : ' + c.texte" @click="deplacer(i, i - 1)">↑</button>
              <button type="button" :disabled="i === cartes.length - 1" :aria-label="'Descendre : ' + c.texte" @click="deplacer(i, i + 1)">↓</button>
            </span>
          </li>
        </ol>
      </div>

      <div>
        <p class="pd-titre"><strong>2.</strong> Une étape essentielle manque. Laquelle ?</p>
        <div class="pd-candidates" role="radiogroup" aria-label="L'étape qui manque">
          <label
            v-for="c in CANDIDATES"
            :key="c.cle"
            class="pd-candidate"
            :class="verifie ? (c.bonne ? 'is-bon' : manquante === c.cle ? 'is-mauvais' : '') : manquante === c.cle ? 'is-choisi' : ''"
          >
            <input v-model="manquante" type="radio" name="pd-manquante" :value="c.cle" class="pd-radio" />
            <span>{{ c.texte }}</span>
            <small v-if="verifie">{{ c.pourquoi }}</small>
          </label>
        </div>
      </div>
    </div>

    <div class="pd-boutons">
      <button type="button" class="pd-action is-principal" @click="verifie = true">Vérifier</button>
      <span v-if="verifie" class="pd-score">
        Étapes bien placées : {{ nbBienPlacees }} sur {{ CARTES.length }} ·
        Étape manquante : {{ bonneCandidate ? "trouvée ✓" : "pas encore ✗" }}
      </span>
    </div>
    <p v-if="verifie" class="pd-corr">
      Les étapes « Choisit le samedi » et « Indique 1 adulte et 2 enfants » peuvent s'inverser : les deux ordres sont bons,
      selon l'outil. Les étapes en rouge sont mal placées : déplacez-les, puis vérifiez de nouveau.
    </p>

    <p class="pd-rappel">Vos réponses restent dans ce navigateur, mais elles peuvent disparaître si la cache est vidée. <strong>Copiez-les dans vos notes</strong> : la partie 1 du Lab 11 vous demande de faire la même chose pour votre client.</p>
    <div class="pd-pied">
      <BoutonCopier :texte="texteReponses" />
      <button type="button" class="pd-action" @click="reinitialiser">Recommencer</button>
    </div>
  </section>
</template>

<style scoped>
.pd {
  margin: 1.25rem 0 1.75rem;
  padding: 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.9rem;
  background: var(--vp-c-bg-soft);
  font-size: 0.875rem;
}
.pd-but { margin: 0 0 0.8rem !important; display: flex; flex-wrap: wrap; gap: 0.35rem; align-items: center; font-size: 0.85rem; }
.pd-pastille { padding: 0.05rem 0.5rem; border-radius: 999px; background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); font-weight: 700; font-size: 0.75rem; }
.pd-colonnes { display: grid; grid-template-columns: minmax(0, 3fr) minmax(0, 2fr); gap: 1rem; }
@media (max-width: 720px) { .pd-colonnes { grid-template-columns: 1fr; } }
.pd-titre { margin: 0 0 0.45rem !important; font-size: 0.85rem; }
.pd-titre span { color: var(--vp-c-text-2); font-size: 0.78rem; }
.pd-liste { display: grid; gap: 0.3rem; margin: 0 !important; padding: 0 !important; list-style: none; }
.pd-carte {
  display: flex;
  gap: 0.5rem;
  align-items: center;
  margin: 0 !important;
  padding: 0.4rem 0.5rem;
  border: 2px solid var(--vp-c-divider);
  border-radius: 0.6rem;
  background: var(--vp-c-bg);
  cursor: grab;
  transition: border-color 0.15s, opacity 0.15s;
}
.pd-carte:hover { border-color: var(--vp-c-brand-1); }
.pd-carte.is-glisse { opacity: 0.4; }
.pd-carte.is-bon { border-color: var(--vp-c-green-1); background: var(--vp-c-green-soft); }
.pd-carte.is-mauvais { border-color: var(--vp-c-red-1); background: var(--vp-c-red-soft); }
.pd-num {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 1.5rem;
  height: 1.5rem;
  border-radius: 50%;
  background: var(--vp-c-default-soft);
  font-weight: 800;
  font-size: 0.75rem;
}
.pd-texte { flex: 1; line-height: 1.35; }
.pd-ou {
  margin-left: 0.4rem;
  padding: 0 0.35rem;
  border-radius: 0.3rem;
  background: var(--vp-c-default-soft);
  color: var(--vp-c-text-2);
  font-size: 0.68rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  white-space: nowrap;
}
.pd-fleches { display: flex; gap: 0.2rem; }
.pd-fleches button {
  width: 1.6rem;
  height: 1.6rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.4rem;
  background: var(--vp-c-bg-soft);
  font-weight: 700;
}
.pd-fleches button:hover:not(:disabled) { border-color: var(--vp-c-brand-1); color: var(--vp-c-brand-1); }
.pd-fleches button:disabled { opacity: 0.3; }
.pd-candidates { display: grid; gap: 0.35rem; }
.pd-candidate {
  position: relative;
  display: grid;
  gap: 0.3rem;
  padding: 0.5rem 0.6rem;
  border: 2px solid var(--vp-c-divider);
  border-radius: 0.6rem;
  background: var(--vp-c-bg);
  cursor: pointer;
}
.pd-candidate:hover { border-color: var(--vp-c-brand-1); }
.pd-candidate:focus-within { outline: 2px solid var(--vp-c-brand-1); outline-offset: 1px; }
.pd-candidate.is-choisi { border-color: var(--vp-c-brand-1); background: var(--vp-c-brand-soft); font-weight: 600; }
.pd-candidate.is-bon { border-color: var(--vp-c-green-1); background: var(--vp-c-green-soft); }
.pd-candidate.is-mauvais { border-color: var(--vp-c-red-1); background: var(--vp-c-red-soft); }
.pd-candidate small { font-size: 0.76rem; line-height: 1.45; color: var(--vp-c-text-2); font-weight: 400; }
.pd-radio { position: absolute; opacity: 0; width: 1px; height: 1px; }
.pd-boutons { display: flex; flex-wrap: wrap; gap: 0.6rem; align-items: center; margin-top: 0.9rem; }
.pd-score { font-size: 0.8rem; color: var(--vp-c-text-2); }
.pd-corr { margin: 0.5rem 0 0 !important; font-size: 0.8rem; color: var(--vp-c-text-2); }
.pd-action { padding: 0.3rem 0.8rem; border-radius: 0.65rem; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg); font-size: 0.8rem; }
.pd-action:hover { border-color: var(--vp-c-brand-1); }
.pd-action.is-principal { border-color: var(--vp-c-brand-1); color: var(--vp-c-brand-1); font-weight: 600; }
.pd-rappel { margin: 0.75rem 0 0.6rem !important; font-size: 0.78rem; color: var(--vp-c-text-2); }
.pd-pied { display: flex; flex-wrap: wrap; gap: 0.4rem; padding-top: 0.75rem; border-top: 1px solid var(--vp-c-divider); }
</style>
