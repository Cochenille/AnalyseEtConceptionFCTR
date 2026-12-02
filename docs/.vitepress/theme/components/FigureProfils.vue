<script setup lang="ts">
// Séance 10, étape 1 : les six profils d'utilisateurs d'Aventure Saint-Maurice.
// Les trois sortes de clients viennent de la réponse de Mélanie à la rencontre du 25 novembre;
// les trois profils de l'équipe viennent de « Qui modifie le site ? ».
type Profil = {
  initiale: string;
  role: string;
  exemple: string;
  veut: string;
  gene: string;
  citation: string;
};

const CLIENTS: Profil[] = [
  {
    initiale: "P",
    role: "Le parent",
    exemple: "Isabelle, 38 ans, Trois-Rivières, deux enfants de 8 et 11 ans",
    veut: "Réserver le kayak du samedi le soir, sur son téléphone, et savoir quoi apporter.",
    gene: "Appeler pendant les heures d'ouverture. Signer trois décharges pour trois enfants.",
    citation: "Les familles du Québec, avec des enfants de 6 à 14 ans : c'est le gros du monde.",
  },
  {
    initiale: "G",
    role: "Le responsable de groupe",
    exemple: "Marc, enseignant de 6e année, revient chaque mois de juin avec 28 élèves",
    veut: "Demander une soumission, payer le dépôt, faire signer les parents avant la sortie.",
    gene: "Courir après 28 décharges papier le matin même.",
    citation: "Les écoles reviennent presque toutes chaque année.",
  },
  {
    initiale: "T",
    role: "Le touriste anglophone",
    exemple: "Sarah et Mike, un couple d'Ottawa, en vacances pour trois jours",
    veut: "Réserver la via ferrata en anglais, souvent la semaine même.",
    gene: "Un site en français seulement, ou un prix qu'on cherche pendant cinq minutes.",
    citation: "Un quart des réservations se font en anglais.",
  },
];

const EQUIPE: Profil[] = [
  {
    initiale: "M",
    role: "La gérante",
    exemple: "Mélanie : tout le site, les prix, les approbations",
    veut: "Changer un prix en deux minutes, sans appeler personne.",
    gene: "Plus d'une demi-heure par semaine l'été.",
    citation: "Simple, pour moi : je change un prix en deux minutes.",
  },
  {
    initiale: "K",
    role: "La préposée à l'accueil",
    exemple: "Karine, de mai à septembre : les réservations et les horaires, pas les prix",
    veut: "Prendre une réservation au téléphone directement dans l'outil.",
    gene: "60 appels un après-midi d'orage. Recopier dans l'Excel.",
    citation: "Plus rien dans l'Excel.",
  },
  {
    initiale: "Gu",
    role: "Le guide",
    exemple: "Un étudiant de 17 à 22 ans, avec son propre téléphone",
    veut: "Voir la liste de son groupe du jour : qui a signé, qui est allergique.",
    gene: "Pas de réseau au quai. Une formation de plus de dix minutes.",
    citation: "Le guide ouvre sa liste au chalet, sur le Wi-Fi, avant de partir.",
  },
];

const GROUPES = [
  { titre: "Les clients", sous: "ceux qui réservent", profils: CLIENTS, classe: "is-client" },
  { titre: "L'équipe", sous: "ceux qui gèrent", profils: EQUIPE, classe: "is-equipe" },
];
</script>

<template>
  <figure class="fig7 pf">
    <div v-for="g in GROUPES" :key="g.titre" class="pf-groupe" :class="g.classe">
      <p class="pf-groupe-titre">{{ g.titre }} <span>· {{ g.sous }}</span></p>
      <div class="pf-cartes">
        <article v-for="p in g.profils" :key="p.role" class="pf-carte">
          <header class="pf-tete">
            <span class="pf-avatar" aria-hidden="true">{{ p.initiale }}</span>
            <div>
              <strong class="pf-role">{{ p.role }}</strong>
              <span class="pf-exemple">{{ p.exemple }}</span>
            </div>
          </header>
          <p class="pf-ligne"><span class="pf-etiq is-veut">Veut</span>{{ p.veut }}</p>
          <p class="pf-ligne"><span class="pf-etiq is-gene">Ce qui bloque</span>{{ p.gene }}</p>
          <blockquote class="pf-citation">« {{ p.citation }} »<span>— Mélanie</span></blockquote>
        </article>
      </div>
    </div>
    <figcaption>
      <strong>Six profils, une seule source : ce que Mélanie a dit.</strong> Le prénom aide à se mettre à la place de la
      personne; dans le récit, on écrit le rôle : « En tant que parent… ». Jamais « en tant qu'utilisateur ».
    </figcaption>
  </figure>
</template>

<style scoped>
.pf-groupe { margin-bottom: 0.9rem; }
.pf-groupe.is-client { --c: var(--vp-c-brand-1); --s: var(--vp-c-brand-soft); }
.pf-groupe.is-equipe { --c: var(--vp-c-yellow-1); --s: var(--vp-c-yellow-soft); }
.pf-groupe-titre { margin: 0 0 0.4rem !important; font-weight: 700; font-size: 0.9rem; }
.pf-groupe-titre span { font-weight: 400; color: var(--vp-c-text-2); }
.pf-cartes { display: grid; grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); gap: 0.55rem; }
.pf-carte {
  display: grid;
  gap: 0.4rem;
  align-content: start;
  padding: 0.7rem;
  border-radius: 0.75rem;
  border-top: 4px solid var(--c);
  background: var(--vp-c-bg);
  font-size: 0.8rem;
  line-height: 1.4;
}
.pf-tete { display: flex; gap: 0.55rem; align-items: center; }
.pf-avatar {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 2.3rem;
  height: 2.3rem;
  border-radius: 50%;
  background: var(--s);
  color: var(--c);
  font-weight: 800;
  font-size: 0.95rem;
}
.pf-role { display: block; font-size: 0.92rem; }
.pf-exemple { display: block; font-size: 0.72rem; color: var(--vp-c-text-2); }
.pf-ligne { margin: 0 !important; line-height: 1.45 !important; }
.pf-etiq {
  display: inline-block;
  margin-right: 0.35rem;
  padding: 0 0.4rem;
  border-radius: 999px;
  font-size: 0.66rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.03em;
}
.pf-etiq.is-veut { background: var(--vp-c-green-soft); color: var(--vp-c-green-1); }
.pf-etiq.is-gene { background: var(--vp-c-red-soft); color: var(--vp-c-red-1); }
.pf-citation {
  margin: 0.1rem 0 0 !important;
  padding: 0.35rem 0.55rem !important;
  border-left: 3px solid var(--c) !important;
  border-radius: 0 0.4rem 0.4rem 0;
  background: var(--vp-c-bg-soft);
  font-style: italic;
  font-size: 0.76rem;
  color: var(--vp-c-text-1) !important;
}
.pf-citation span { display: block; font-style: normal; font-size: 0.68rem; color: var(--vp-c-text-2); }
</style>
