<script setup lang="ts">
import { computed, onMounted, reactive, ref, watch } from "vue";
import BoutonCopier from "./BoutonCopier.vue";

// Séance 10, activité 1 : les huit récits mal écrits envoyés par Mélanie.
// Pour chacun : choisir le défaut principal parmi les cinq de l'étape 3.
// « Vérifier » montre l'explication et une piste pour le réécrire, sans donner la réécriture
// (on réécrit dans le Lab 10, partie 3).

type Defaut = "gros" | "utilite" | "verif" | "flou" | "solution";

const DEFAUTS: Record<Defaut, { nom: string; symbole: string }> = {
  gros: { nom: "Trop gros", symbole: "⧉" },
  utilite: { nom: "Sans utilité claire", symbole: "↺" },
  verif: { nom: "Impossible à vérifier", symbole: "?" },
  flou: { nom: "Flou", symbole: "≈" },
  solution: { nom: "Impose une solution", symbole: "⚙" },
};

type Recit = {
  cle: string;
  qui: string;
  quoi: string;
  pourquoi: string;
  defaut: Defaut;
  explication: string;
  piste: string;
};

const RECITS: Recit[] = [
  {
    cle: "r1",
    qui: "propriétaire",
    quoi: "gérer les réservations, les décharges et les cartes-cadeaux en ligne",
    pourquoi: "sauver du temps",
    defaut: "gros",
    explication:
      "C'est tout le projet en une phrase : trois parties du site, chacune avec plusieurs actions. On ne pourrait jamais dire « ce récit est fait » avant la toute fin. Le « afin de » est faible aussi, mais on coupe d'abord.",
    piste: "Coupez-le en récits d'une seule action. Qui fait quoi, exactement, avec les réservations ? Avec les décharges ?",
  },
  {
    cle: "r2",
    qui: "gérante",
    quoi: "une synchronisation par API avec Viator",
    pourquoi: "éviter les doubles réservations",
    defaut: "solution",
    explication:
      "« Synchronisation par API », c'est une technique : Mélanie a répété le mot d'une équipe sans savoir ce qu'il veut dire. Le « afin de », lui, est excellent : c'est le vrai besoin.",
    piste: "Écrivez ce qu'elle a dit à la rencontre : « Les places doivent se mettre à jour toutes seules, des deux côtés. »",
  },
  {
    cle: "r3",
    qui: "utilisateur",
    quoi: "voir les informations importantes",
    pourquoi: "bien préparer ma sortie",
    defaut: "flou",
    explication:
      "Qui est « l'utilisateur » : un parent, un touriste, une enseignante ? Et quelles informations ? Deux équipes le construiraient de deux façons différentes.",
    piste: "Choisissez un profil, puis les informations qu'il cherche. Mélanie les a nommées : ce qu'on apporte, l'âge minimum, ce qui arrive s'il pleut.",
  },
  {
    cle: "r4",
    qui: "parent",
    quoi: "signer la décharge en ligne",
    pourquoi: "que la décharge soit signée",
    defaut: "utilite",
    explication:
      "Le « afin de » répète le « je veux ». Pourquoi ce parent veut-il signer avant d'arriver ? Sans la raison, on ne sait pas ce qui compte : signer vite, signer pour plusieurs enfants, ou signer de chez soi.",
    piste: "Repensez au samedi matin décrit dans le mandat : la file de 40 personnes devant le comptoir.",
  },
  {
    cle: "r5",
    qui: "touriste anglophone",
    quoi: "un beau site moderne",
    pourquoi: "avoir confiance avant de payer",
    defaut: "verif",
    explication:
      "Beau et moderne pour qui ? Personne ne peut dire oui ou non : « c'est fait ». Ce qui donne confiance à ce touriste se voit et se vérifie : le prix affiché, la page en anglais, de vraies photos.",
    piste: "Qu'est-ce que ce touriste doit voir, en anglais, avant de payer ? Pensez au site de microbrasserie que Mélanie aime.",
  },
  {
    cle: "r6",
    qui: "guide",
    quoi: "une application sur mon téléphone",
    pourquoi: "voir ma liste au quai",
    defaut: "solution",
    explication:
      "« Une application » est une solution, et Mélanie a dit le contraire à la rencontre : les guides ont leur propre téléphone, iPhone ou Android, et elle ne veut rien à installer.",
    piste: "Que veut voir le guide, et quand ? Mélanie : la liste s'ouvre au chalet, sur le Wi-Fi, avant le départ.",
  },
  {
    cle: "r7",
    qui: "touriste",
    quoi: "que tout le site soit en anglais et pouvoir réserver, payer, signer la décharge et recevoir un rappel",
    pourquoi: "venir chez vous",
    defaut: "gros",
    explication:
      "Cinq actions et une traduction complète dans une seule phrase. Chaque morceau se fait, se vérifie et se livre séparément (la décharge pourrait même arriver après le 1er mars).",
    piste: "Comptez les « et » : chacun est peut-être un récit. Gardez « touriste anglophone » comme profil.",
  },
  {
    cle: "r8",
    qui: "gérante",
    quoi: "modifier le site facilement",
    pourquoi: "ne plus dépendre du neveu",
    defaut: "verif",
    explication:
      "« Facilement », c'est le mot de tout le monde, et il ne se vérifie pas. Mélanie a pourtant donné sa propre définition, avec un chiffre. Le « afin de » est très bon : c'est sa grande peur.",
    piste: "Reprenez sa phrase de la rencontre : « Simple, pour moi : je change un prix en deux minutes, sans appeler personne. »",
  },
];

const props = withDefaults(defineProps<{ storageKey?: string }>(), {
  storageKey: "seance10-recits-de-melanie",
});

const choix = reactive<Record<string, Defaut | "">>(Object.fromEntries(RECITS.map((r) => [r.cle, ""])));
const verifie = ref(false);

const nbRepondus = computed(() => RECITS.filter((r) => choix[r.cle]).length);
const nbBons = computed(() => RECITS.filter((r) => choix[r.cle] === r.defaut).length);

function phrase(r: Recit) {
  return `En tant que ${r.qui}, je veux ${r.quoi}, afin de ${r.pourquoi}.`;
}

function texteReponses() {
  const l = ["Séance 10 — Activité 1 : les huit récits de Mélanie", ""];
  RECITS.forEach((r, i) => {
    const c = choix[r.cle];
    l.push(`${i + 1}. « ${phrase(r)} »`);
    l.push(`   Notre choix : ${c ? DEFAUTS[c].nom : "—"}`);
    if (verifie.value) {
      l.push(`   Correction : ${DEFAUTS[r.defaut].nom}`);
      l.push(`   ${r.explication}`);
      l.push(`   Piste pour le réécrire : ${r.piste}`);
    }
    l.push("");
  });
  return l.join("\n");
}

function reinitialiser() {
  if (!confirm("Effacer vos réponses ?")) return;
  for (const r of RECITS) choix[r.cle] = "";
  verifie.value = false;
}

onMounted(() => {
  try {
    const data = JSON.parse(localStorage.getItem(props.storageKey) ?? "null");
    if (!data) return;
    for (const r of RECITS) {
      const c = data.choix?.[r.cle];
      choix[r.cle] = c in DEFAUTS ? c : "";
    }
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

function etat(r: Recit, d: Defaut) {
  if (!verifie.value) return choix[r.cle] === d ? "is-choisi" : "";
  if (d === r.defaut) return choix[r.cle] === d ? "is-bon" : "is-attendu";
  return choix[r.cle] === d ? "is-mauvais" : "";
}
</script>

<template>
  <section class="rm">
    <div class="rm-courriel">
      <div class="rm-entete">
        <div><span>De :</span> Mélanie Gauthier</div>
        <div><span>Objet :</span> J'ai essayé d'écrire des récits!</div>
      </div>
      <p>
        Bonjour, après la rencontre, j'ai lu un peu sur les « récits utilisateurs ». J'en ai écrit huit, pour vous aider.
        Patrick dit qu'ils sont parfaits. Moi, j'ai un doute. Pouvez-vous me dire ce qui cloche ?
      </p>
    </div>

    <ol class="rm-liste">
      <li v-for="(r, i) in RECITS" :key="r.cle" class="rm-carte" :class="verifie ? (choix[r.cle] === r.defaut ? 'is-reussi' : 'is-rate') : ''">
        <p class="rm-phrase">
          <span class="rm-num">{{ i + 1 }}</span>
          <span class="rm-morceaux">
            <span class="is-qui"><b>En tant que</b> {{ r.qui }},</span>
            <span class="is-quoi"><b>je veux</b> {{ r.quoi }},</span>
            <span class="is-pourquoi"><b>afin de</b> {{ r.pourquoi }}.</span>
          </span>
        </p>
        <div class="rm-defauts" role="radiogroup" :aria-label="'Le défaut du récit ' + (i + 1)">
          <label v-for="(d, cle) in DEFAUTS" :key="cle" class="rm-pastille" :class="etat(r, cle as Defaut)">
            <input v-model="choix[r.cle]" type="radio" :value="cle" :name="'rm-' + r.cle" class="rm-radio" />
            <span class="rm-symbole" aria-hidden="true">{{ d.symbole }}</span>{{ d.nom }}
          </label>
        </div>
        <div v-if="verifie" class="rm-corr">
          <p><strong>{{ DEFAUTS[r.defaut].nom }}.</strong> {{ r.explication }}</p>
          <p class="rm-piste"><strong>Piste pour le réécrire :</strong> {{ r.piste }}</p>
        </div>
      </li>
    </ol>

    <div class="rm-boutons">
      <div class="rm-progres" aria-hidden="true"><span :style="{ width: (nbRepondus / RECITS.length) * 100 + '%' }" /></div>
      <span class="rm-compte">{{ nbRepondus }} sur {{ RECITS.length }} classés</span>
      <button type="button" class="rm-action is-principal" @click="verifie = true">Vérifier</button>
      <span v-if="verifie" class="rm-score">Bonnes réponses : {{ nbBons }} sur {{ RECITS.length }}.</span>
    </div>

    <p class="rm-rappel">Vos réponses restent dans ce navigateur, mais elles peuvent disparaître si la cache est vidée. <strong>Copiez-les dans vos notes</strong> : vous en aurez besoin dans le Lab 10, partie 3.</p>
    <div class="rm-pied">
      <BoutonCopier :texte="texteReponses" />
      <button type="button" class="rm-action" @click="reinitialiser">Recommencer</button>
    </div>
  </section>
</template>

<style scoped>
.rm {
  --c-qui: var(--vp-c-brand-1); --s-qui: var(--vp-c-brand-soft);
  --c-quoi: var(--vp-c-purple-1); --s-quoi: var(--vp-c-purple-soft);
  --c-pourquoi: var(--vp-c-green-1); --s-pourquoi: var(--vp-c-green-soft);
  margin: 1.25rem 0 1.75rem;
  padding: 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.9rem;
  background: var(--vp-c-bg-soft);
  font-size: 0.875rem;
}
.is-qui { --c: var(--c-qui); --s: var(--s-qui); }
.is-quoi { --c: var(--c-quoi); --s: var(--s-quoi); }
.is-pourquoi { --c: var(--c-pourquoi); --s: var(--s-pourquoi); }

.rm-courriel {
  margin-bottom: 0.9rem;
  padding: 0.75rem 0.9rem;
  border-left: 4px solid var(--vp-c-yellow-1);
  border-radius: 0 0.6rem 0.6rem 0;
  background: var(--vp-c-bg);
}
.rm-entete { font-size: 0.78rem; color: var(--vp-c-text-2); }
.rm-entete span { font-weight: 700; }
.rm-courriel p { margin: 0.4rem 0 0 !important; font-style: italic; }

.rm-liste {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 0.6rem;
  margin: 0 !important;
  padding: 0 !important;
  list-style: none;
}
.rm-carte {
  margin: 0 !important;
  padding: 0.75rem;
  border: 2px solid transparent;
  border-radius: 0.75rem;
  background: var(--vp-c-bg);
  transition: border-color 0.2s;
}
.rm-carte.is-reussi { border-color: var(--vp-c-green-2); }
.rm-carte.is-rate { border-color: var(--vp-c-red-2); }
.rm-phrase { display: flex; gap: 0.5rem; margin: 0 0 0.55rem !important; line-height: 1.85; }
.rm-morceaux { display: flex; flex-direction: column; align-items: flex-start; gap: 0.25rem; line-height: 1.5; }
.rm-morceaux > span {
  padding: 0.1rem 0.3rem;
  border-radius: 0.3rem;
  background: var(--s);
  box-decoration-break: clone;
  -webkit-box-decoration-break: clone;
}
.rm-phrase b { color: var(--c); }
.rm-num {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 1.6rem;
  height: 1.6rem;
  margin-top: 0.15rem;
  border-radius: 50%;
  background: var(--vp-c-yellow-soft);
  color: var(--vp-c-yellow-1);
  font-weight: 700;
  font-size: 0.8rem;
}
.rm-defauts { display: flex; flex-wrap: wrap; gap: 0.3rem; }
.rm-pastille {
  position: relative;
  display: inline-flex;
  gap: 0.3rem;
  align-items: center;
  padding: 0.2rem 0.6rem 0.2rem 0.3rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  font-size: 0.75rem;
  cursor: pointer;
  transition: border-color 0.15s, background 0.15s;
}
.rm-pastille:hover { border-color: var(--vp-c-brand-1); }
.rm-pastille:focus-within { outline: 2px solid var(--vp-c-brand-1); outline-offset: 1px; }
.rm-radio { position: absolute; opacity: 0; width: 1px; height: 1px; }
.rm-symbole {
  display: grid;
  place-items: center;
  width: 1.3rem;
  height: 1.3rem;
  border-radius: 50%;
  background: var(--vp-c-bg);
  font-weight: 800;
  font-size: 0.75rem;
}
.rm-pastille.is-choisi { border-color: var(--vp-c-brand-1); background: var(--vp-c-brand-soft); font-weight: 600; }
.rm-pastille.is-bon { border-color: var(--vp-c-green-1); background: var(--vp-c-green-soft); font-weight: 600; }
.rm-pastille.is-mauvais { border-color: var(--vp-c-red-1); background: var(--vp-c-red-soft); text-decoration: line-through; }
.rm-pastille.is-attendu { border: 1px dashed var(--vp-c-green-1); }
.rm-corr {
  margin-top: 0.6rem;
  padding-top: 0.55rem;
  border-top: 1px dashed var(--vp-c-divider);
  font-size: 0.8rem;
  line-height: 1.5;
}
.rm-corr p { margin: 0 !important; }
.rm-piste { margin-top: 0.35rem !important; color: var(--vp-c-text-2); }
.rm-boutons { display: flex; flex-wrap: wrap; gap: 0.6rem; align-items: center; margin-top: 0.8rem; }
.rm-progres { width: 8rem; height: 0.45rem; border-radius: 999px; background: var(--vp-c-default-soft); overflow: hidden; }
.rm-progres span { display: block; height: 100%; background: var(--vp-c-brand-1); transition: width 0.25s; }
.rm-compte, .rm-score { font-size: 0.8rem; color: var(--vp-c-text-2); }
.rm-action {
  padding: 0.3rem 0.8rem;
  border-radius: 0.65rem;
  border: 1px solid var(--vp-c-divider);
  background: var(--vp-c-bg);
  font-size: 0.8rem;
}
.rm-action:hover { border-color: var(--vp-c-brand-1); }
.rm-action.is-principal { border-color: var(--vp-c-brand-1); color: var(--vp-c-brand-1); font-weight: 600; }
.rm-rappel { margin: 0.75rem 0 0.6rem !important; font-size: 0.78rem; color: var(--vp-c-text-2); }
.rm-pied { display: flex; flex-wrap: wrap; gap: 0.4rem; padding-top: 0.75rem; border-top: 1px solid var(--vp-c-divider); }
</style>
