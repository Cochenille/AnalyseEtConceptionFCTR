import { defineConfig } from "vitepress";
import { withMermaid } from "vitepress-plugin-mermaid";

// https://vitepress.dev/reference/site-config
export default withMermaid(defineConfig({
	base: "/AnalyseEtConceptionFCTR/",
	lang: "fr-CA",
	cleanUrls: true,
	title: "582-A05-RI",
	description:
		"Analyse et conception Web — Plan de cours, calendrier et ressources",
	themeConfig: {
		logo: {
			light: "/logos/logo-ctr.png",
			dark: "/logos/logo-ctr-blanc.png",
			alt: "Cégep de Trois-Rivières",
		},

		nav: [
			{ text: "Plan de cours", link: "/plan-cours/plan-de-cours" },
			{ text: "Calendrier", link: "/plan-cours/calendrier" },
			{ text: "Mandat", link: "/mandat/" },
			{
				text: "Évaluations",
				items: [
					{ text: "Évaluation 1 — Évaluation technique", link: "/evaluations/evaluation-1" },
					{ text: "Évaluation 2 — Proposition technique", link: "/evaluations/evaluation-2" },
				],
			},
			{
				text: "Modules",
				items: [
					{ text: "Partie 1 — Faisabilité technique", link: "/modules/01-faisabilite/" },
					{ text: "Partie 2 — Conception d'un projet Web", link: "/modules/02-conception/" },
				],
			},
		],
		sidebar: [
			{
				text: "Documents généraux",
				items: [
					{ text: "Plan de cours", link: "/plan-cours/plan-de-cours" },
					{ text: "Calendrier", link: "/plan-cours/calendrier" },
					{ text: "Mandat — Aventure Saint-Maurice", link: "/mandat/" },
				],
			},
			{
				text: "Modules du cours",
				collapsed: false,
				items: [
					{
						text: "Partie 1 — Faisabilité technique",
						collapsed: false,
						items: [
							{ text: "Présentation", link: "/modules/01-faisabilite/" },
							{
								text: "Séance 1 — Mettre un site en ligne",
								link: "/modules/01-faisabilite/01-mettre-un-site-en-ligne",
							},
							{
								text: "Activité — Le trajet d'une page Web",
								link: "/modules/01-faisabilite/activite-casse-tete",
							},
							{
								text: "Séance 2 — Contraintes et risques",
								link: "/modules/01-faisabilite/02-contraintes-et-risques",
							},
							{
								text: "Séance 3 — La veille technologique",
								link: "/modules/01-faisabilite/03-veille-technologique",
							},
							{
								text: "Séance 4 — Essayer et comparer des outils",
								link: "/modules/01-faisabilite/04-essayer-et-comparer",
							},
							{
								text: "Séance 5 — Écrire pour le client",
								link: "/modules/01-faisabilite/05-ecrire-pour-le-client",
							},
							{
								text: "Séance 6 — Réviser le rapport",
								link: "/modules/01-faisabilite/06-reviser-le-rapport",
							},
							{
								text: "Séance 7 — Les formats de fichiers",
								link: "/modules/01-faisabilite/07-formats-de-fichiers",
							},
							{
								text: "Séance 8 — Estimer et chiffrer",
								link: "/modules/01-faisabilite/08-estimer-et-chiffrer",
							},
						],
					},
					{
						text: "Partie 2 — Conception d'un projet Web",
						collapsed: false,
						items: [
							{ text: "Présentation", link: "/modules/02-conception/" },
							{
								text: "Séance 9 — La rencontre avec la cliente",
								link: "/modules/02-conception/09-rencontre-avec-la-cliente",
							},
							{
								text: "Séance 10 — Écrire des récits utilisateurs",
								link: "/modules/02-conception/10-ecrire-des-recits",
							},
							{
								text: "Séance 11 — Le parcours de l'utilisateur",
								link: "/modules/02-conception/11-parcours-utilisateur",
							},
							{
								text: "Séance 12 — Les priorités et la grille des maquettes",
								link: "/modules/02-conception/12-priorites-et-grille",
							},
						],
					},
				],
			},
			{
				text: "Laboratoires",
				collapsed: false,
				items: [
					{ text: "Lab 01 — Enquête technique", link: "/labs/lab01-enquete-technique" },
					{ text: "Lab 02 — Radiographie du mandat", link: "/labs/lab02-radiographie-mandat" },
					{ text: "Lab 03 — Le plan d'essai", link: "/labs/lab03-plan-essai" },
					{ text: "Lab 04 — Les essais", link: "/labs/lab04-essais" },
					{ text: "Lab 05 — Écrire pour Mélanie", link: "/labs/lab05-ecrire-pour-melanie" },
					{ text: "Lab 06 — Réviser le rapport", link: "/labs/lab06-reviser-le-rapport" },
					{ text: "Lab 07 — Alléger les médias", link: "/labs/lab07-alleger-les-medias" },
					{ text: "Lab 08 — Estimer et chiffrer", link: "/labs/lab08-estimer-et-chiffrer" },
					{ text: "Lab 09 — La rencontre avec Mélanie", link: "/labs/lab09-rencontre-avec-melanie" },
					{ text: "Lab 10 — La liste de travail", link: "/labs/lab10-liste-de-travail" },
					{ text: "Lab 11 — Le parcours d'un client", link: "/labs/lab11-parcours-client" },
					{ text: "Lab 12 — Le minimum pour le 1er mars", link: "/labs/lab12-minimum-premier-mars" },
				],
			},
			{
				text: "Évaluations",
				collapsed: false,
				items: [
					{ text: "Évaluation 1 — Évaluation technique", link: "/evaluations/evaluation-1" },
					{ text: "Évaluation 2 — Proposition technique", link: "/evaluations/evaluation-2" },
				],
			},
		],

		search: {
			provider: "local",
		},
	},
	mermaid: {
		flowchart: { wrappingWidth: 400 },
	},
	vite: {
		optimizeDeps: {
			include: [
				"fastdom",
				"fastdom/extensions/fastdom-promised.js",
			],
		},
	},
}));
