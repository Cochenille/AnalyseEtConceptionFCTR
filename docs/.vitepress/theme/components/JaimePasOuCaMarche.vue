<script setup lang="ts">
// Séance 12, activité 2 : « je n'aime pas » ou « ça ne fonctionne pas » ? (plan de cours, semaine 12)
// Un stagiaire a monté la maquette de la page Via ferrata. Huit commentaires reçus en réunion,
// chacun relié à un endroit de la maquette (pastille numérotée). Pour chacun : goût ou problème ?
// Si c'est un problème : quel critère de la grille (B, O, F, C, A) ?
import { computed, onMounted, reactive, ref, watch } from "vue";
import BoutonCopier from "./BoutonCopier.vue";

type Sorte = "gout" | "probleme";
type Critere = "B" | "O" | "F" | "C" | "A";

const CRITERES: Record<Critere, string> = {
  B: "Besoin",
  O: "Organisation",
  F: "Facilité",
  C: "Cohérence",
  A: "Accessibilité",
};

type Commentaire = { qui: string; dit: string; sorte: Sorte; critere?: Critere; pourquoi: string };

const COMMENTAIRES: Commentaire[] = [
  { qui: "Patrick", dit: "J'aime pas le vert en haut de la page. Moi, j'aurais pris un orange.", sorte: "gout", pourquoi: "Personne n'est bloqué par une couleur. En plus, le vert forêt vient du logo, que Mélanie garde." },
  { qui: "Mélanie", dit: "Ces photos-là, c'est pas nous autres. On dirait une banque d'images.", sorte: "probleme", critere: "B", pourquoi: "Mélanie l'a décidé : de vraies photos de chez nous. Ce que le client a décidé n'est plus un goût, c'est une exigence." },
  { qui: "Karine", dit: "Le prix est tout en bas, après trois paragraphes sur l'histoire de la falaise.", sorte: "probleme", critere: "O", pourquoi: "Sur son téléphone, la touriste doit descendre longtemps avant de voir ce qu'elle cherche. Règle 1." },
  { qui: "Un collègue du studio", dit: "La police fait pas assez moderne.", sorte: "gout", pourquoi: "Qui ça dérange, à quelle étape ? Personne ne peut le dire. Si le texte se lit bien, c'est un goût." },
  { qui: "Patrick", dit: "Le texte blanc sur la photo, je le lis pas pantoute au soleil.", sorte: "probleme", critere: "A", pourquoi: "Ça sonne comme un goût, mais c'est le contraste : tout le monde au soleil a le même problème. Règle 5." },
  { qui: "Mélanie", dit: "En haut, c'est écrit « Book now ». Sur la page du kayak, c'est « Réserver ».", sorte: "probleme", critere: "C", pourquoi: "Le même geste a deux noms, et l'anglais apparaît sur la page en français. Règle 4." },
  { qui: "Karine", dit: "Le bouton du bas dit « Écrivez-nous pour réserver ». On peut même pas choisir une date.", sorte: "probleme", critere: "B", pourquoi: "Le récit « réserver et payer en ligne » ne se fait pas sur cette page. C'est un Doit du 1er mars : bloquant." },
  { qui: "Un client à l'essai", dit: "J'ai oublié mon courriel, ça m'a dit « Erreur : champ invalide (code 0x42) ».", sorte: "probleme", critere: "F", pourquoi: "Le message ne dit ni quel champ, ni quoi faire. Règle 3 : parler comme le client." },
];

const props = withDefaults(defineProps<{ storageKey?: string }>(), {
  storageKey: "seance12-jaime-pas-ou-ca-marche",
});

const sortes = reactive<Record<number, Sorte | "">>(Object.fromEntries(COMMENTAIRES.map((_, i) => [i, ""])));
const criteres = reactive<Record<number, Critere | "">>(Object.fromEntries(COMMENTAIRES.map((_, i) => [i, ""])));
const verifie = ref(false);
const actif = ref<number | null>(null);

function bon(i: number) {
  const c = COMMENTAIRES[i];
  if (sortes[i] !== c.sorte) return false;
  return c.sorte === "gout" || criteres[i] === c.critere;
}
const nbBons = computed(() => COMMENTAIRES.filter((_, i) => bon(i)).length);
const nbRepondus = computed(() => COMMENTAIRES.filter((_, i) => sortes[i] && (sortes[i] === "gout" || criteres[i])).length);

function etatSorte(i: number, s: Sorte) {
  if (!verifie.value) return sortes[i] === s ? "is-choisi" : "";
  if (s === COMMENTAIRES[i].sorte) return sortes[i] === s ? "is-bon" : "is-attendu";
  return sortes[i] === s ? "is-mauvais" : "";
}
function etatCritere(i: number, k: Critere) {
  if (!verifie.value) return criteres[i] === k ? "is-choisi" : "";
  if (k === COMMENTAIRES[i].critere) return criteres[i] === k ? "is-bon" : "is-attendu";
  return criteres[i] === k ? "is-mauvais" : "";
}

function reponse(i: number) {
  if (!sortes[i]) return "—";
  if (sortes[i] === "gout") return "Goût";
  return criteres[i] ? `Problème, ${CRITERES[criteres[i] as Critere]}` : "Problème";
}
function attendu(c: Commentaire) {
  return c.sorte === "gout" ? "Goût" : `Problème, ${CRITERES[c.critere as Critere]}`;
}

function texteReponses() {
  const l = ["Séance 12 — Activité 2 : je n'aime pas, ou ça ne fonctionne pas ?", ""];
  COMMENTAIRES.forEach((c, i) => {
    l.push(`${i + 1}. ${c.qui} : « ${c.dit} » — notre réponse : ${reponse(i)}`);
    if (verifie.value) l.push(`   Correction : ${attendu(c)}. ${c.pourquoi}`);
  });
  if (verifie.value) l.push("", `Bonnes réponses : ${nbBons.value} sur ${COMMENTAIRES.length}`);
  return l.join("\n");
}

function htmlReponses() {
  const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const lignes = COMMENTAIRES.map((c, i) => {
    const corr = verifie.value ? `<td>${attendu(c)}. ${esc(c.pourquoi)}</td>` : "";
    return `<tr><td>${i + 1}</td><td>${esc(c.qui)} : « ${esc(c.dit)} »</td><td>${reponse(i)}</td>${corr}</tr>`;
  }).join("");
  const tete = `<tr><th>#</th><th>Commentaire</th><th>Notre réponse</th>${verifie.value ? "<th>Correction</th>" : ""}</tr>`;
  return `<p><strong>Séance 12 — Activité 2 : je n'aime pas, ou ça ne fonctionne pas ?</strong></p><table border="1" cellpadding="4">${tete}${lignes}</table>`;
}

function reinitialiser() {
  if (!confirm("Effacer vos réponses ?")) return;
  COMMENTAIRES.forEach((_, i) => {
    sortes[i] = "";
    criteres[i] = "";
  });
  verifie.value = false;
}

onMounted(() => {
  try {
    const data = JSON.parse(localStorage.getItem(props.storageKey) ?? "null");
    if (!data) return;
    COMMENTAIRES.forEach((_, i) => {
      const s = data.sortes?.[i];
      const k = data.criteres?.[i];
      sortes[i] = s === "gout" || s === "probleme" ? s : "";
      criteres[i] = k in CRITERES ? k : "";
    });
    verifie.value = data.verifie === true;
  } catch {
    /* stockage indisponible : on part de réponses vides */
  }
});

watch([sortes, criteres, verifie], () => {
  try {
    localStorage.setItem(props.storageKey, JSON.stringify({ sortes, criteres, verifie: verifie.value }));
  } catch {
    /* stockage indisponible : rien à faire */
  }
});
</script>

<template>
  <section class="jp">
    <div class="jp-colonnes">
      <div class="jp-tel" aria-label="Maquette de la page Via ferrata, avec des pastilles numérotées" role="img">
        <div class="jp-ecran">
          <div class="jp-zone jp-entete">
            <span>Aventure Saint-Maurice</span>
            <span class="jp-zone jp-book">Book now<b class="jp-pin" :class="{ 'is-actif': actif === 5 }">6</b></span>
            <b class="jp-pin" :class="{ 'is-actif': actif === 0 }">1</b>
          </div>
          <div class="jp-zone jp-photo">
            <span class="jp-filigrane">banque d'images</span>
            <span class="jp-zone jp-slogan">Vivez l'aventure à flanc de falaise<b class="jp-pin" :class="{ 'is-actif': actif === 4 }">5</b></span>
            <b class="jp-pin" :class="{ 'is-actif': actif === 1 }">2</b>
          </div>
          <div class="jp-zone">
            <p class="jp-titre">Notre histoire<b class="jp-pin" :class="{ 'is-actif': actif === 3 }">4</b></p>
            <span class="jp-ligne" /><span class="jp-ligne" /><span class="jp-ligne court" />
            <span class="jp-ligne" /><span class="jp-ligne" /><span class="jp-ligne court" />
            <span class="jp-ligne" /><span class="jp-ligne court" />
          </div>
          <div class="jp-zone jp-prix">
            Prix et horaires : par adulte, par enfant, départs aux 30 minutes
            <b class="jp-pin" :class="{ 'is-actif': actif === 2 }">3</b>
          </div>
          <div class="jp-zone">
            <span class="jp-etiq">Votre courriel</span>
            <span class="jp-champ" />
            <span class="jp-erreur">Erreur : champ invalide (code 0x42)</span>
            <b class="jp-pin" :class="{ 'is-actif': actif === 7 }">8</b>
          </div>
          <div class="jp-zone jp-bouton">
            Écrivez-nous pour réserver
            <b class="jp-pin" :class="{ 'is-actif': actif === 6 }">7</b>
          </div>
        </div>
      </div>

      <ol class="jp-liste">
        <li
          v-for="(c, i) in COMMENTAIRES"
          :key="i"
          class="jp-ligne-c"
          @mouseenter="actif = i"
          @mouseleave="actif = null"
          @focusin="actif = i"
          @focusout="actif = null"
        >
          <p class="jp-dit"><span class="jp-num">{{ i + 1 }}</span><span><strong>{{ c.qui }} :</strong> « {{ c.dit }} »</span></p>
          <div class="jp-choix">
            <span class="jp-groupe" role="radiogroup" :aria-label="'Goût ou problème, commentaire ' + (i + 1)">
              <label class="jp-pastille" :class="etatSorte(i, 'gout')">
                <input v-model="sortes[i]" type="radio" :name="'jp-s-' + i" value="gout" class="jp-radio" />Goût
              </label>
              <label class="jp-pastille" :class="etatSorte(i, 'probleme')">
                <input v-model="sortes[i]" type="radio" :name="'jp-s-' + i" value="probleme" class="jp-radio" />Problème
              </label>
            </span>
            <span v-if="sortes[i] === 'probleme'" class="jp-groupe" role="radiogroup" :aria-label="'Critère, commentaire ' + (i + 1)">
              <label v-for="(nom, k) in CRITERES" :key="k" class="jp-pastille jp-lettre" :class="etatCritere(i, k as Critere)" :title="nom">
                <input v-model="criteres[i]" type="radio" :name="'jp-c-' + i" :value="k" class="jp-radio" />{{ k }}
              </label>
            </span>
          </div>
          <p v-if="verifie" class="jp-pourquoi"><strong>{{ attendu(c) }}.</strong> {{ c.pourquoi }}</p>
        </li>
      </ol>
    </div>

    <p class="jp-cle">B = Besoin · O = Organisation · F = Facilité · C = Cohérence · A = Accessibilité</p>

    <div class="jp-boutons">
      <span class="jp-compte">{{ nbRepondus }} sur {{ COMMENTAIRES.length }} commentaires classés</span>
      <button type="button" class="jp-action is-principal" @click="verifie = true">Vérifier</button>
      <span v-if="verifie" class="jp-compte">Bonnes réponses : {{ nbBons }} sur {{ COMMENTAIRES.length }}.</span>
    </div>

    <p class="jp-rappel">Vos réponses restent dans ce navigateur, mais elles peuvent disparaître si la cache est vidée. <strong>Copiez-les dans vos notes</strong> : la partie 3 du Lab 12 vous demande de réécrire des commentaires de la même façon.</p>
    <div class="jp-pied">
      <BoutonCopier :texte="texteReponses" :html="htmlReponses" />
      <button type="button" class="jp-action" @click="reinitialiser">Recommencer</button>
    </div>
  </section>
</template>

<style scoped>
.jp {
  margin: 1.25rem 0 1.75rem;
  padding: 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.9rem;
  background: var(--vp-c-bg-soft);
  font-size: 0.875rem;
}
.jp-colonnes { display: grid; grid-template-columns: 250px minmax(0, 1fr); gap: 1rem; align-items: start; }
@media (max-width: 720px) { .jp-colonnes { grid-template-columns: 1fr; } .jp-tel { justify-self: center; } }

.jp-tel {
  position: sticky;
  top: calc(var(--vp-nav-height, 64px) + 1rem);
  width: 250px;
  padding: 0.6rem 0.45rem;
  border: 3px solid var(--vp-c-text-2);
  border-radius: 1.6rem;
  background: var(--vp-c-text-1);
}
.jp-ecran { display: grid; gap: 0.45rem; padding: 0 0 0.6rem; overflow: hidden; border-radius: 1.1rem; background: #fff; color: #222; font-size: 0.66rem; line-height: 1.35; }
.jp-zone { position: relative; }
.jp-ecran > .jp-zone:not(.jp-entete):not(.jp-photo) { margin: 0 0.6rem; }
.jp-entete { display: flex; justify-content: space-between; align-items: center; padding: 0.5rem 0.6rem 0.5rem 1.5rem; background: #1f5e48; color: #fff; font-weight: 800; }
.jp-book { padding: 0.15rem 0.45rem; border-radius: 0.3rem; background: #2f6fd6; font-size: 0.6rem; }
.jp-photo { display: grid; place-items: end start; height: 120px; padding: 0.5rem 0.6rem; background: linear-gradient(170deg, #f0d7a8, #e9b77c 40%, #9a8f86); }
.jp-filigrane { position: absolute; inset: 0; display: grid; place-items: center; color: rgba(255, 255, 255, 0.55); font-size: 0.95rem; font-weight: 800; letter-spacing: 0.08em; text-transform: uppercase; transform: rotate(-14deg); }
.jp-slogan { color: #fdf6ea; font-size: 0.66rem; font-weight: 300; }
.jp-titre { margin: 0 0 0.2rem !important; font-family: "Times New Roman", serif; font-size: 0.85rem; font-weight: 700; }
.jp-ligne { display: block; height: 0.3rem; margin-bottom: 0.22rem; border-radius: 0.2rem; background: #dcdcdc; }
.jp-ligne.court { width: 62%; }
.jp-prix { padding: 0.35rem 0.45rem; border-radius: 0.3rem; background: #f3f3f3; color: #555; font-size: 0.6rem; }
.jp-etiq { display: block; font-size: 0.6rem; color: #555; }
.jp-champ { display: block; height: 0.95rem; border: 1px solid #c0392b; border-radius: 0.25rem; }
.jp-erreur { display: block; margin-top: 0.15rem; color: #c0392b; font-size: 0.56rem; }
.jp-bouton { padding: 0.4rem; border-radius: 0.4rem; background: #e07a1f; color: #fff; font-weight: 700; text-align: center; }

.jp-pin {
  position: absolute;
  top: -0.35rem;
  right: -0.35rem;
  display: grid;
  place-items: center;
  width: 1.15rem;
  height: 1.15rem;
  border: 2px solid #fff;
  border-radius: 50%;
  background: #c0392b;
  color: #fff;
  font-size: 0.6rem;
  font-weight: 800;
  font-style: normal;
  line-height: 1;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  transition: transform 0.2s;
}
.jp-entete > .jp-pin { top: 0.15rem; right: auto; left: 0.15rem; }
.jp-photo > .jp-pin { top: 0.3rem; right: 0.3rem; }
.jp-book .jp-pin, .jp-slogan .jp-pin, .jp-titre .jp-pin { top: -0.55rem; right: -0.6rem; }
.jp-pin.is-actif { transform: scale(1.5); background: var(--vp-c-brand-1); }

.jp-liste { display: grid; gap: 0.35rem; margin: 0 !important; padding: 0 !important; list-style: none; }
.jp-ligne-c { display: grid; gap: 0.35rem; margin: 0 !important; padding: 0.5rem 0.6rem; border-radius: 0.6rem; background: var(--vp-c-bg); }
.jp-ligne-c:hover, .jp-ligne-c:focus-within { box-shadow: inset 0 0 0 1px var(--vp-c-brand-1); }
.jp-dit { display: flex; gap: 0.5rem; margin: 0 !important; line-height: 1.4 !important; }
.jp-num {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 1.4rem;
  height: 1.4rem;
  border-radius: 50%;
  background: #c0392b;
  color: #fff;
  font-weight: 800;
  font-size: 0.7rem;
}
.jp-choix { display: flex; flex-wrap: wrap; gap: 0.5rem; padding-left: 1.9rem; }
.jp-groupe { display: inline-flex; flex-wrap: wrap; gap: 0.25rem; }
.jp-pastille {
  position: relative;
  padding: 0.15rem 0.6rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  font-size: 0.74rem;
  cursor: pointer;
}
.jp-lettre { min-width: 1.8rem; padding: 0.15rem 0.4rem; font-weight: 700; text-align: center; }
.jp-pastille:hover { border-color: var(--vp-c-brand-1); }
.jp-pastille:focus-within { outline: 2px solid var(--vp-c-brand-1); outline-offset: 1px; }
.jp-radio { position: absolute; opacity: 0; width: 1px; height: 1px; }
.jp-pastille.is-choisi { border-color: var(--vp-c-brand-1); background: var(--vp-c-brand-soft); font-weight: 700; }
.jp-pastille.is-bon { border-color: var(--vp-c-green-1); background: var(--vp-c-green-soft); font-weight: 700; }
.jp-pastille.is-mauvais { border-color: var(--vp-c-red-1); background: var(--vp-c-red-soft); text-decoration: line-through; }
.jp-pastille.is-attendu { border: 1px dashed var(--vp-c-green-1); }
.jp-pourquoi { margin: 0 !important; padding: 0.3rem 0 0 1.9rem; border-top: 1px dashed var(--vp-c-divider); font-size: 0.78rem; line-height: 1.45 !important; color: var(--vp-c-text-2); }
.jp-cle { margin: 0.7rem 0 0 !important; font-size: 0.75rem; color: var(--vp-c-text-2); }

.jp-boutons { display: flex; flex-wrap: wrap; gap: 0.6rem; align-items: center; margin-top: 0.7rem; }
.jp-compte { font-size: 0.8rem; color: var(--vp-c-text-2); }
.jp-action { padding: 0.3rem 0.8rem; border-radius: 0.65rem; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg); font-size: 0.8rem; }
.jp-action:hover { border-color: var(--vp-c-brand-1); }
.jp-action.is-principal { border-color: var(--vp-c-brand-1); color: var(--vp-c-brand-1); font-weight: 600; }
.jp-rappel { margin: 0.75rem 0 0.6rem !important; font-size: 0.78rem; color: var(--vp-c-text-2); }
.jp-pied { display: flex; flex-wrap: wrap; gap: 0.4rem; padding-top: 0.75rem; border-top: 1px solid var(--vp-c-divider); }
@media (max-width: 640px) { .jp-choix, .jp-pourquoi { padding-left: 0; } }
</style>
