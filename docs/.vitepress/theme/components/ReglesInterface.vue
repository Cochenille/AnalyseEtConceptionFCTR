<script setup lang="ts">
// Séance 12, étape 2 : les règles de base d'une interface réussie (plan de cours, semaine 12).
// Cinq règles, chacune avec un écran d'Aventure Saint-Maurice « avant » et « après ».
// En classe : on montre « Avant », le groupe écrit dans le chat ce qui cloche, puis on montre « Après ».
// Chaque règle nourrit un critère de la grille des maquettes (étape 3).
import { ref } from "vue";

const REGLES = [
  {
    titre: "Le plus important en premier",
    critere: "Organisation",
    question: "Qu'est-ce qu'une touriste vient chercher sur cette page ?",
    lecon: "Sur un téléphone, l'écran montre peu. Ce que la personne vient chercher (quoi, quand, combien, le bouton) passe avant ce qu'on a envie de raconter.",
  },
  {
    titre: "Montrer où on en est",
    critere: "Facilité",
    question: "Isabelle est rendue où ? Combien d'écrans reste-t-il ?",
    lecon: "La personne sait toujours à quelle étape elle est, combien il en reste et ce qu'elle a choisi. Après le paiement, un message clair : « C'est réservé! »",
  },
  {
    titre: "Parler comme le client",
    critere: "Facilité",
    question: "Que comprend Isabelle de ce message ? Que doit-elle faire ?",
    lecon: "Les mots du client, pas ceux du programmeur. Un message d'erreur dit ce qui s'est passé et quoi faire maintenant.",
  },
  {
    titre: "Pareil partout",
    critere: "Cohérence",
    question: "Ces trois boutons font-ils la même chose ?",
    lecon: "Le même geste a le même nom, la même couleur et la même place sur toutes les pages. Sinon, la personne se demande si c'est autre chose.",
  },
  {
    titre: "Lisible par tous",
    critere: "Accessibilité",
    question: "Un client lit cette page au soleil, sur le quai. Que voit-il ?",
    lecon: "Assez de contraste, un texte assez gros, des boutons qui disent ce qu'ils font. Le programme d'aide des kayaks adaptés l'exige aussi.",
  },
];

const actuelle = ref(0);
const apres = ref(false);

function choisir(i: number) {
  actuelle.value = i;
  apres.value = false;
}
</script>

<template>
  <figure class="fig7 ri">
    <div class="ri-onglets" role="tablist" aria-label="Les cinq règles">
      <button
        v-for="(r, i) in REGLES"
        :key="i"
        type="button"
        role="tab"
        class="ri-onglet"
        :class="{ 'is-actif': i === actuelle }"
        :aria-selected="i === actuelle"
        @click="choisir(i)"
      >
        <span class="ri-num">{{ i + 1 }}</span>{{ r.titre }}
      </button>
    </div>

    <div class="ri-corps">
      <div class="ri-ecran-bloc">
        <div class="ri-bascule" role="group" aria-label="Version de l'écran">
          <button type="button" :class="{ 'is-actif': !apres }" @click="apres = false">Avant</button>
          <button type="button" :class="{ 'is-actif': apres }" @click="apres = true">Après</button>
        </div>

        <!-- Règle 1 : le plus important en premier -->
        <div v-if="actuelle === 0" class="ri-tel">
          <div class="ri-ecran">
            <p class="m-logo">Aventure Saint-Maurice</p>
            <template v-if="!apres">
              <p class="m-titre">Notre histoire</p>
              <span class="m-ligne" /><span class="m-ligne" /><span class="m-ligne court" />
              <span class="m-ligne" /><span class="m-ligne" /><span class="m-ligne court" />
              <p class="m-titre">La via ferrata</p>
              <span class="m-ligne" /><span class="m-ligne" /><span class="m-ligne court" />
              <p class="m-petit">Prix et horaires : voir plus bas</p>
              <p class="m-petit m-lien">réserver</p>
            </template>
            <template v-else>
              <div class="m-photo">Photo de Patrick sur la falaise</div>
              <p class="m-titre">Via ferrata La Falaise</p>
              <p class="m-info">Départs aux 30 minutes<br />8 personnes au plus par départ</p>
              <span class="m-bouton">Voir les départs</span>
              <p class="m-titre petit">Notre histoire</p>
              <span class="m-ligne" /><span class="m-ligne court" />
            </template>
          </div>
        </div>

        <!-- Règle 2 : montrer où on en est -->
        <div v-else-if="actuelle === 1" class="ri-tel">
          <div class="ri-ecran">
            <p class="m-logo">Aventure Saint-Maurice</p>
            <template v-if="apres">
              <div class="m-etapes"><i class="fait" /><i class="ici" /><i /><i /></div>
              <p class="m-petit centre">Étape 2 de 4 · Vos informations</p>
              <p class="m-recap">Excursion guidée en kayak<br />sam. 10 juillet, 9 h · 2 adultes, 1 enfant</p>
            </template>
            <p class="m-titre">Vos informations</p>
            <span class="m-etiq">Prénom et nom</span><span class="m-champ" />
            <span class="m-etiq">Courriel</span><span class="m-champ" />
            <span class="m-etiq">Cellulaire</span><span class="m-champ" />
            <span class="m-bouton">{{ apres ? "Continuer vers le paiement" : "Continuer" }}</span>
          </div>
        </div>

        <!-- Règle 3 : parler comme le client -->
        <div v-else-if="actuelle === 2" class="ri-tel">
          <div class="ri-ecran">
            <p class="m-logo">Aventure Saint-Maurice</p>
            <p class="m-titre">Paiement</p>
            <span class="m-etiq">{{ apres ? "Heure de départ" : "Créneau sélectionné" }}</span>
            <span class="m-champ plein">sam. 10 juillet, 9 h</span>
            <span class="m-etiq">Carte de crédit</span>
            <span class="m-champ plein erreur">•••• 4821</span>
            <p v-if="!apres" class="m-erreur">Erreur 402 : transaction refusée par la passerelle (code DCL-05).</p>
            <p v-else class="m-erreur">Votre carte a été refusée. Rien n'a été payé. Vérifiez le numéro ou essayez une autre carte.</p>
            <span class="m-bouton">{{ apres ? "Payer 175 $" : "Soumettre" }}</span>
          </div>
        </div>

        <!-- Règle 4 : pareil partout -->
        <div v-else-if="actuelle === 3" class="ri-pages">
          <div v-for="(p, i) in ['Kayak', 'Via ferrata', 'Prêt-à-camper']" :key="p" class="ri-page">
            <p class="m-logo">Aventure Saint-Maurice</p>
            <div class="m-photo petite">{{ p }}</div>
            <span class="m-ligne" /><span class="m-ligne court" />
            <span
              class="m-bouton"
              :class="!apres ? ['', 'bleu gauche', 'orange'][i] : ''"
            >{{ apres ? "Réserver" : ["Réserver", "Book now", "Acheter"][i] }}</span>
          </div>
        </div>

        <!-- Règle 5 : lisible par tous -->
        <div v-else class="ri-tel">
          <div class="ri-ecran">
            <p class="m-logo">Aventure Saint-Maurice</p>
            <div class="m-photo haute" :class="{ 'avec-bande': apres }">
              <span v-if="!apres" class="m-pale">Kayaks adaptés : réservez votre sortie en toute autonomie</span>
              <span v-else class="m-bande">Kayaks adaptés : réservez votre sortie en toute autonomie</span>
            </div>
            <template v-if="!apres">
              <p class="m-minuscule">Pour l'accès au quai et les détails, cliquez ici.</p>
              <span class="m-bouton icone" aria-hidden="true">→</span>
            </template>
            <template v-else>
              <p class="m-info">Accès au quai en fauteuil roulant. Un guide vous aide à embarquer.</p>
              <span class="m-bouton">Réserver un kayak adapté</span>
            </template>
          </div>
        </div>
      </div>

      <div class="ri-texte">
        <p class="ri-critere">Règle {{ actuelle + 1 }} · critère de la grille : <strong>{{ REGLES[actuelle].critere }}</strong></p>
        <p class="ri-titre">{{ REGLES[actuelle].titre }}</p>
        <p class="ri-question"><span>Dans le chat</span>{{ REGLES[actuelle].question }}</p>
        <p v-if="apres" class="ri-lecon">{{ REGLES[actuelle].lecon }}</p>
        <p v-else class="ri-attente">Regardez « Avant », écrivez ce qui cloche, puis cliquez sur « Après ».</p>
      </div>
    </div>

    <figcaption>
      <strong>Cinq règles, cinq questions à poser à n'importe quel écran.</strong> Elles ne disent pas si c'est beau :
      elles disent si la personne y arrive. On les retrouve dans la grille des maquettes, juste après.
    </figcaption>
  </figure>
</template>

<style scoped>
.ri-onglets { display: flex; flex-wrap: wrap; gap: 0.3rem; margin-bottom: 0.8rem; }
.ri-onglet {
  display: inline-flex;
  gap: 0.35rem;
  align-items: center;
  padding: 0.25rem 0.7rem 0.25rem 0.3rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  background: var(--vp-c-bg);
  font-size: 0.78rem;
}
.ri-onglet:hover { border-color: var(--vp-c-brand-1); }
.ri-onglet.is-actif { border-color: var(--vp-c-brand-1); background: var(--vp-c-brand-soft); font-weight: 700; }
.ri-num {
  display: grid;
  place-items: center;
  width: 1.3rem;
  height: 1.3rem;
  border-radius: 50%;
  background: var(--vp-c-default-soft);
  font-weight: 800;
  font-size: 0.7rem;
}
.ri-onglet.is-actif .ri-num { background: var(--vp-c-brand-1); color: #fff; }

.ri-corps { display: grid; grid-template-columns: auto minmax(0, 1fr); gap: 1.2rem; align-items: start; }
@media (max-width: 720px) { .ri-corps { grid-template-columns: 1fr; } }
.ri-ecran-bloc { display: grid; gap: 0.5rem; justify-items: center; }
.ri-bascule { display: inline-flex; padding: 0.15rem; border-radius: 999px; background: var(--vp-c-default-soft); }
.ri-bascule button { padding: 0.2rem 0.9rem; border-radius: 999px; font-size: 0.78rem; font-weight: 600; color: var(--vp-c-text-2); }
.ri-bascule button.is-actif { background: var(--vp-c-bg); color: var(--vp-c-text-1); box-shadow: 0 1px 3px rgba(0, 0, 0, 0.15); }

.ri-tel { width: 220px; padding: 0.55rem 0.4rem; border: 3px solid var(--vp-c-text-2); border-radius: 1.5rem; background: var(--vp-c-text-1); }
.ri-ecran { display: grid; gap: 0.3rem; min-height: 330px; align-content: start; padding: 0.6rem; border-radius: 1.05rem; background: #fff; color: #222; font-size: 0.68rem; line-height: 1.35; }
.ri-pages { display: flex; gap: 0.4rem; }
.ri-page { display: grid; gap: 0.3rem; align-content: start; width: 118px; padding: 0.45rem; border: 1px solid var(--vp-c-divider); border-radius: 0.5rem; background: #fff; color: #222; font-size: 0.62rem; }
@media (max-width: 480px) { .ri-page { width: 92px; } }

.m-logo { margin: 0 !important; color: #1f5e48; font-weight: 800; font-size: 0.72rem; text-align: center; }
.m-titre { margin: 0.2rem 0 0 !important; font-weight: 800; font-size: 0.82rem; }
.m-titre.petit { font-size: 0.7rem; color: #555; }
.m-ligne { display: block; height: 0.32rem; border-radius: 0.2rem; background: #d9d9d9; }
.m-ligne.court { width: 65%; }
.m-petit { margin: 0 !important; font-size: 0.6rem; color: #888; }
.m-petit.centre { text-align: center; color: #1f5e48; font-weight: 700; }
.m-lien { color: #1f5e78; text-decoration: underline; }
.m-info { margin: 0 !important; color: #333; }
.m-photo {
  display: grid;
  place-items: center;
  height: 70px;
  border-radius: 0.45rem;
  background: linear-gradient(160deg, #7fa7b8, #3c6e5a 60%, #2a4a3c);
  color: #fff;
  font-size: 0.6rem;
  font-style: italic;
  text-align: center;
}
.m-photo.petite { height: 48px; font-style: normal; font-weight: 700; }
.m-photo.haute { position: relative; height: 130px; place-items: end start; padding: 0.5rem; background: linear-gradient(160deg, #cfe0e6, #a9c6c9 55%, #8fb3a8); }
.m-pale { font-style: normal; color: #f4f4f4; font-size: 0.58rem; line-height: 1.3; }
.m-photo.avec-bande { padding: 0; place-items: end stretch; }
.m-bande { display: block; font-style: normal; padding: 0.4rem 0.5rem; border-radius: 0 0 0.45rem 0.45rem; background: rgba(20, 45, 36, 0.92); color: #fff; font-size: 0.72rem; font-weight: 700; line-height: 1.3; }
.m-minuscule { margin: 0 !important; color: #aaa; font-size: 0.5rem; }
.m-bouton { margin-top: 0.25rem; padding: 0.38rem; border-radius: 0.4rem; background: #1f5e48; color: #fff; font-weight: 700; text-align: center; }
.m-bouton.bleu { background: #2f6fd6; }
.m-bouton.orange { background: #e07a1f; border-radius: 999px; }
.m-bouton.gauche { justify-self: start; padding: 0.3rem 0.5rem; }
.m-bouton.icone { justify-self: end; width: 2rem; padding: 0.3rem; background: #9bb5aa; }
.m-etiq { margin-top: 0.15rem; font-size: 0.62rem; color: #555; }
.m-champ { display: block; height: 1rem; border: 1px solid #ccc; border-radius: 0.25rem; }
.m-champ.plein { height: auto; padding: 0.2rem 0.35rem; }
.m-champ.erreur { border-color: #c0392b; }
.m-erreur { margin: 0 !important; padding: 0.35rem 0.45rem; border-radius: 0.3rem; background: #fdecea; color: #8e2a1e; font-size: 0.62rem; }
.m-etapes { display: flex; justify-content: center; gap: 0.3rem; margin-top: 0.15rem; }
.m-etapes i { width: 1.6rem; height: 0.3rem; border-radius: 0.2rem; background: #ddd; }
.m-etapes i.fait { background: #1f5e48; }
.m-etapes i.ici { background: #6fae94; }
.m-recap { margin: 0 !important; padding: 0.3rem 0.4rem; border-radius: 0.3rem; background: #eef5f1; font-size: 0.6rem; }

.ri-texte { display: grid; gap: 0.5rem; align-content: start; }
.ri-texte p { margin: 0 !important; }
.ri-critere { font-size: 0.75rem; color: var(--vp-c-text-2); }
.ri-titre { font-size: 1.25rem; font-weight: 800; line-height: 1.25 !important; }
.ri-question { display: grid; gap: 0.15rem; padding: 0.5rem 0.65rem; border-radius: 0.55rem; background: var(--vp-c-bg); font-weight: 600; }
.ri-question span { font-size: 0.66rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; color: var(--vp-c-brand-1); }
.ri-lecon { padding: 0.55rem 0.7rem; border-left: 4px solid var(--vp-c-green-1); border-radius: 0.45rem; background: var(--vp-c-green-soft); font-size: 0.88rem; line-height: 1.5 !important; }
.ri-attente { font-size: 0.8rem; font-style: italic; color: var(--vp-c-text-2); }
</style>
