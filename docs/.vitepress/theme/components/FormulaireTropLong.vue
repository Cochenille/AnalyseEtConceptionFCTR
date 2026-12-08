<script setup lang="ts">
// Séance 11, activité 2 : le formulaire de réservation trop long.
// Un stagiaire a monté l'écran « Vos informations » de l'excursion guidée en kayak : 14 cases.
// Pour chaque case : la garder, l'enlever, ou la mettre ailleurs (la décharge, le formulaire des groupes).
// Les réponses s'appuient sur les décisions de Mélanie (rencontre du 25 novembre).
import { computed, onMounted, reactive, ref, watch } from "vue";
import BoutonCopier from "./BoutonCopier.vue";

type Choix = "garder" | "enlever" | "ailleurs";

const CHOIX: Record<Choix, { nom: string; symbole: string }> = {
  garder: { nom: "Garder", symbole: "✓" },
  enlever: { nom: "Enlever", symbole: "✕" },
  ailleurs: { nom: "Mettre ailleurs", symbole: "→" },
};

type Case = { cle: string; libelle: string; genre: "texte" | "coche" | "choix"; attendu: Choix; pourquoi: string };

const CASES: Case[] = [
  { cle: "nom", libelle: "Prénom et nom *", genre: "texte", attendu: "garder", pourquoi: "« Un nom, un courriel et un téléphone, c'est assez. » Le guide la retrouve sur sa liste." },
  { cle: "courriel", libelle: "Courriel *", genre: "texte", attendu: "garder", pourquoi: "La confirmation part par courriel, avec le lien de la décharge." },
  { cle: "cell", libelle: "Cellulaire *", genre: "texte", attendu: "garder", pourquoi: "Un jour d'orage, Mélanie prévient tout le départ d'un coup, par texto." },
  { cle: "adresse", libelle: "Adresse postale *", genre: "texte", attendu: "enlever", pourquoi: "On ne poste rien à personne. Personne ne s'en servira." },
  { cle: "naissance", libelle: "Votre date de naissance *", genre: "texte", attendu: "enlever", pourquoi: "C'est l'âge des participants qui compte, pas celui de la personne qui paie." },
  { cle: "motdepasse", libelle: "Créez un mot de passe *", genre: "texte", attendu: "enlever", pourquoi: "« Surtout pas! Les gens détestent ça. » On réserve sans créer de compte." },
  { cle: "nombre", libelle: "Nombre d'adultes et d'enfants *", genre: "choix", attendu: "garder", pourquoi: "Le prix change : 65 $ par adulte, 45 $ par enfant. Et les places du départ aussi." },
  { cle: "age", libelle: "Âge de chaque enfant *", genre: "choix", attendu: "garder", pourquoi: "Kayak : dès 6 ans, dans un double avec un adulte. Le site peut refuser un enfant de 4 ans avant le paiement, pas au quai." },
  { cle: "sante", libelle: "Allergies, épilepsie, problèmes cardiaques, sait nager *", genre: "texte", attendu: "ailleurs", pourquoi: "C'est la décharge : une par personne, par saison. La demander à chaque réservation fait tout remplir de nouveau." },
  { cle: "signature", libelle: "Signez la décharge ici *", genre: "texte", attendu: "ailleurs", pourquoi: "« Le lien de la décharge doit partir avec la confirmation. » On la signe après avoir payé, pas avant." },
  { cle: "ecole", libelle: "Nom de l'entreprise ou de l'école", genre: "texte", attendu: "ailleurs", pourquoi: "Les groupes ne réservent pas ici : ils remplissent le formulaire de demande, et Mélanie fait la soumission." },
  { cle: "source", libelle: "Comment nous avez-vous connus ? *", genre: "choix", attendu: "enlever", pourquoi: "Une case obligatoire de plus. Les statistiques du site disent d'où viennent les réservations, sans rien demander au client." },
  { cle: "infolettre", libelle: "☑ Je veux recevoir l'infolettre (déjà cochée)", genre: "coche", attendu: "enlever", pourquoi: "Il n'y a pas d'infolettre. Et une case déjà cochée ne prouve pas que la personne a donné son accord." },
  { cle: "conditions", libelle: "☐ J'ai lu les conditions : annulation à 48 h, retard de 15 min *", genre: "coche", attendu: "garder", pourquoi: "« Ça doit être écrit avant de payer. » C'est l'étape qui manquait à l'activité 1." },
];

const props = withDefaults(defineProps<{ storageKey?: string }>(), {
  storageKey: "seance11-formulaire-trop-long",
});

const choix = reactive<Record<string, Choix | "">>(Object.fromEntries(CASES.map((c) => [c.cle, ""])));
const verifie = ref(false);

const nbCases = computed(() => CASES.filter((c) => choix[c.cle] !== "enlever" && choix[c.cle] !== "ailleurs").length);
const nbRepondues = computed(() => CASES.filter((c) => choix[c.cle]).length);
const nbBonnes = computed(() => CASES.filter((c) => choix[c.cle] === c.attendu).length);
const nbAttendu = CASES.filter((c) => c.attendu === "garder").length;

function etat(c: Case, k: Choix) {
  if (!verifie.value) return choix[c.cle] === k ? "is-choisi" : "";
  if (k === c.attendu) return choix[c.cle] === k ? "is-bon" : "is-attendu";
  return choix[c.cle] === k ? "is-mauvais" : "";
}

function texteReponses() {
  const l = ["Séance 11 — Activité 2 : le formulaire trop long", ""];
  CASES.forEach((c, i) => {
    const ch = choix[c.cle];
    l.push(`${i + 1}. ${c.libelle.replace(/[☑☐] /, "")} — notre choix : ${ch ? CHOIX[ch].nom : "—"}`);
    if (verifie.value) l.push(`   Correction : ${CHOIX[c.attendu].nom}. ${c.pourquoi}`);
  });
  l.push("", `Cases à remplir avec nos choix : ${nbCases.value} (au départ : ${CASES.length})`);
  return l.join("\n");
}

function reinitialiser() {
  if (!confirm("Effacer vos réponses ?")) return;
  for (const c of CASES) choix[c.cle] = "";
  verifie.value = false;
}

onMounted(() => {
  try {
    const data = JSON.parse(localStorage.getItem(props.storageKey) ?? "null");
    if (!data) return;
    for (const c of CASES) {
      const v = data.choix?.[c.cle];
      choix[c.cle] = v in CHOIX ? v : "";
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
</script>

<template>
  <section class="ft">
    <div class="ft-colonnes">
      <div class="ft-telephone" aria-hidden="true">
        <div class="ft-ecran">
          <p class="ft-entete">Aventure Saint-Maurice</p>
          <p class="ft-etape">Excursion guidée en kayak · sam. 10 juillet, 9 h<br /><strong>Étape 4 sur 6 : vos informations</strong></p>
          <div
            v-for="c in CASES"
            :key="c.cle"
            class="ft-champ"
            :class="{ 'is-parti': choix[c.cle] === 'enlever', 'is-ailleurs': choix[c.cle] === 'ailleurs' }"
          >
            <span>{{ c.libelle }}</span>
            <span v-if="c.genre !== 'coche'" class="ft-boite" />
          </div>
          <span class="ft-bouton">Continuer vers le paiement</span>
        </div>
      </div>

      <div>
        <div class="ft-compteur" :class="{ 'is-ok': nbCases <= nbAttendu }">
          <span class="ft-chiffre">{{ nbCases }}</span>
          <span>cases à remplir sur l'écran<br /><small>au départ : {{ CASES.length }}</small></span>
        </div>
        <ol class="ft-liste">
          <li v-for="(c, i) in CASES" :key="c.cle" class="ft-ligne">
            <span class="ft-libelle"><span class="ft-num">{{ i + 1 }}</span>{{ c.libelle }}</span>
            <span class="ft-choix" role="radiogroup" :aria-label="'Que faire de la case : ' + c.libelle">
              <label v-for="(d, k) in CHOIX" :key="k" class="ft-pastille" :class="etat(c, k as Choix)">
                <input v-model="choix[c.cle]" type="radio" :name="'ft-' + c.cle" :value="k" class="ft-radio" />
                <span aria-hidden="true">{{ d.symbole }}</span>{{ d.nom }}
              </label>
            </span>
            <span v-if="verifie" class="ft-pourquoi"><strong>{{ CHOIX[c.attendu].nom }}.</strong> {{ c.pourquoi }}</span>
          </li>
        </ol>
      </div>
    </div>

    <div class="ft-boutons">
      <span class="ft-compte">{{ nbRepondues }} sur {{ CASES.length }} cases décidées</span>
      <button type="button" class="ft-action is-principal" @click="verifie = true">Vérifier</button>
      <span v-if="verifie" class="ft-compte">Bonnes réponses : {{ nbBonnes }} sur {{ CASES.length }}. Avec les bons choix, il reste {{ nbAttendu }} cases.</span>
    </div>

    <p class="ft-rappel">Vos réponses restent dans ce navigateur, mais elles peuvent disparaître si la cache est vidée. <strong>Copiez-les dans vos notes</strong> : la partie 2 du Lab 11 vous demande de compter les cases de votre propre parcours.</p>
    <div class="ft-pied">
      <BoutonCopier :texte="texteReponses" />
      <button type="button" class="ft-action" @click="reinitialiser">Recommencer</button>
    </div>
  </section>
</template>

<style scoped>
.ft {
  margin: 1.25rem 0 1.75rem;
  padding: 1rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 0.9rem;
  background: var(--vp-c-bg-soft);
  font-size: 0.875rem;
}
.ft-colonnes { display: grid; grid-template-columns: 230px minmax(0, 1fr); gap: 1rem; align-items: start; }
@media (max-width: 720px) { .ft-colonnes { grid-template-columns: 1fr; } .ft-telephone { display: none; } }

.ft-telephone {
  position: sticky;
  top: calc(var(--vp-nav-height, 64px) + 1rem);
  padding: 0.6rem 0.45rem;
  border: 3px solid var(--vp-c-text-2);
  border-radius: 1.6rem;
  background: var(--vp-c-text-1);
}
.ft-ecran { display: grid; gap: 0.3rem; padding: 0.6rem; border-radius: 1.1rem; background: var(--vp-c-bg); font-size: 0.66rem; line-height: 1.3; }
.ft-entete { margin: 0 !important; color: #1f5e48; font-weight: 800; font-size: 0.75rem; text-align: center; }
.ft-etape { margin: 0 0 0.2rem !important; color: var(--vp-c-text-2); text-align: center; }
.ft-champ { display: grid; gap: 0.12rem; transition: opacity 0.25s; }
.ft-boite { display: block; height: 0.9rem; border: 1px solid var(--vp-c-divider); border-radius: 0.25rem; background: var(--vp-c-bg-soft); }
.ft-champ.is-parti { opacity: 0.25; text-decoration: line-through; }
.ft-champ.is-ailleurs { opacity: 0.4; font-style: italic; }
.ft-bouton { margin-top: 0.3rem; padding: 0.35rem; border-radius: 0.4rem; background: #1f5e48; color: #fff; font-weight: 700; text-align: center; }

.ft-compteur {
  display: flex;
  gap: 0.6rem;
  align-items: center;
  margin-bottom: 0.6rem;
  padding: 0.5rem 0.75rem;
  border-radius: 0.7rem;
  background: var(--vp-c-red-soft);
  font-size: 0.85rem;
  line-height: 1.3;
  transition: background 0.25s;
}
.ft-compteur.is-ok { background: var(--vp-c-green-soft); }
.ft-compteur small { color: var(--vp-c-text-2); }
.ft-chiffre { font-size: 2rem; font-weight: 800; font-variant-numeric: tabular-nums; min-width: 2.4rem; text-align: center; }

.ft-liste { display: grid; gap: 0.3rem; margin: 0 !important; padding: 0 !important; list-style: none; }
.ft-ligne {
  display: grid;
  gap: 0.3rem;
  margin: 0 !important;
  padding: 0.45rem 0.55rem;
  border-radius: 0.6rem;
  background: var(--vp-c-bg);
}
.ft-choix { padding-left: 1.8rem; }
.ft-libelle { display: flex; gap: 0.4rem; align-items: center; line-height: 1.35; }
.ft-num {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 1.4rem;
  height: 1.4rem;
  border-radius: 50%;
  background: var(--vp-c-default-soft);
  font-weight: 800;
  font-size: 0.7rem;
}
.ft-choix { display: flex; flex-wrap: wrap; gap: 0.25rem; }
.ft-pastille {
  position: relative;
  display: inline-flex;
  gap: 0.25rem;
  align-items: center;
  padding: 0.15rem 0.55rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: var(--vp-c-bg-soft);
  font-size: 0.74rem;
  cursor: pointer;
  white-space: nowrap;
}
.ft-pastille:hover { border-color: var(--vp-c-brand-1); }
.ft-pastille:focus-within { outline: 2px solid var(--vp-c-brand-1); outline-offset: 1px; }
.ft-radio { position: absolute; opacity: 0; width: 1px; height: 1px; }
.ft-pastille.is-choisi { border-color: var(--vp-c-brand-1); background: var(--vp-c-brand-soft); font-weight: 600; }
.ft-pastille.is-bon { border-color: var(--vp-c-green-1); background: var(--vp-c-green-soft); font-weight: 600; }
.ft-pastille.is-mauvais { border-color: var(--vp-c-red-1); background: var(--vp-c-red-soft); text-decoration: line-through; }
.ft-pastille.is-attendu { border: 1px dashed var(--vp-c-green-1); }
.ft-pourquoi { padding-top: 0.3rem; border-top: 1px dashed var(--vp-c-divider); font-size: 0.78rem; line-height: 1.45; color: var(--vp-c-text-2); }

.ft-boutons { display: flex; flex-wrap: wrap; gap: 0.6rem; align-items: center; margin-top: 0.9rem; }
.ft-compte { font-size: 0.8rem; color: var(--vp-c-text-2); }
.ft-action { padding: 0.3rem 0.8rem; border-radius: 0.65rem; border: 1px solid var(--vp-c-divider); background: var(--vp-c-bg); font-size: 0.8rem; }
.ft-action:hover { border-color: var(--vp-c-brand-1); }
.ft-action.is-principal { border-color: var(--vp-c-brand-1); color: var(--vp-c-brand-1); font-weight: 600; }
.ft-rappel { margin: 0.75rem 0 0.6rem !important; font-size: 0.78rem; color: var(--vp-c-text-2); }
.ft-pied { display: flex; flex-wrap: wrap; gap: 0.4rem; padding-top: 0.75rem; border-top: 1px solid var(--vp-c-divider); }
</style>
