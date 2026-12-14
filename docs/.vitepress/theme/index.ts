// https://vitepress.dev/guide/custom-theme
import { h } from 'vue'
import Theme from 'vitepress/theme'
import './style.css'
import './custom.css'
import WeeklyTodo from "./components/WeeklyTodo.vue"
import TrajetCartes from "./components/TrajetCartes.vue"
import TrajetAnime from "./components/TrajetAnime.vue"
import EchelleSites from "./components/EchelleSites.vue"
import CoutsAnnees from "./components/CoutsAnnees.vue"
import TriContraintes from "./components/TriContraintes.vue"
import ParcoursLab from "./components/ParcoursLab.vue"
import JaugesPageSpeed from "./components/JaugesPageSpeed.vue"
import BarreNavigateur from "./components/BarreNavigateur.vue"
import TriExigences from "./components/TriExigences.vue"
import PhrasesCachees from "./components/PhrasesCachees.vue"
import MatriceRisques from "./components/MatriceRisques.vue"
import RetourLab01 from "./components/RetourLab01.vue"
import TriSources from "./components/TriSources.vue"
import GrillePrix from "./components/GrillePrix.vue"
import ConstatOuRecommandation from "./components/ConstatOuRecommandation.vue"
import CoutTroisAns from "./components/CoutTroisAns.vue"
import NotesCinqQuestions from "./components/NotesCinqQuestions.vue"
import EcrirePourMelanie from "./components/EcrirePourMelanie.vue"
import ChoisirResume from "./components/ChoisirResume.vue"
import OuCaPerdDesPoints from "./components/OuCaPerdDesPoints.vue"
import ChasseFautes from "./components/ChasseFautes.vue"
import QuelFormat from "./components/QuelFormat.vue"
import TexteRemplacement from "./components/TexteRemplacement.vue"
import DossierPatrick from "./components/DossierPatrick.vue"
import MatricielVectoriel from "./components/MatricielVectoriel.vue"
import PerteSansPerte from "./components/PerteSansPerte.vue"
import ComparerQualite from "./components/ComparerQualite.vue"
import EchelleDimensions from "./components/EchelleDimensions.vue"
import VoileContraste from "./components/VoileContraste.vue"
import VersionImprimable from "./components/VersionImprimable.vue"
import EstimationTroisChiffres from "./components/EstimationTroisChiffres.vue"
import EntrerDansLeBudget from "./components/EntrerDansLeBudget.vue"
import FigurePoids from "./components/FigurePoids.vue"
import FigureTroisChiffres from "./components/FigureTroisChiffres.vue"
import FigureOublis from "./components/FigureOublis.vue"
import FilDeLaSeance from "./components/FilDeLaSeance.vue"
import FigureEcheancier from "./components/FigureEcheancier.vue"
import FigureDevis from "./components/FigureDevis.vue"
import FigureTroisFacons from "./components/FigureTroisFacons.vue"
import CeQuElleVeut from "./components/CeQuElleVeut.vue"
import FigureUnePhraseDeuxProjets from "./components/FigureUnePhraseDeuxProjets.vue"
import FigureTroisSortes from "./components/FigureTroisSortes.vue"
import FigureRecit from "./components/FigureRecit.vue"
import FigureDeLaQuestionAuRapport from "./components/FigureDeLaQuestionAuRapport.vue"
import FigureTroisComparaisons from "./components/FigureTroisComparaisons.vue"
import FigureProfils from "./components/FigureProfils.vue"
import FigureDeLaReponseAuRecit from "./components/FigureDeLaReponseAuRecit.vue"
import FigureCinqDefauts from "./components/FigureCinqDefauts.vue"
import RecitsDeMelanie from "./components/RecitsDeMelanie.vue"
import FigureParcours from "./components/FigureParcours.vue"
import ParcoursEnDesordre from "./components/ParcoursEnDesordre.vue"
import FigureAccroches from "./components/FigureAccroches.vue"
import FormulaireTropLong from "./components/FormulaireTropLong.vue"
import FigureEtSi from "./components/FigureEtSi.vue"
import FigureQuatrePiles from "./components/FigureQuatrePiles.vue"
import LigneDuPremierMars from "./components/LigneDuPremierMars.vue"
import ReglesInterface from "./components/ReglesInterface.vue"
import FigureGrilleMaquettes from "./components/FigureGrilleMaquettes.vue"
import JaimePasOuCaMarche from "./components/JaimePasOuCaMarche.vue"


export default {
  extends: Theme,
  Layout: () => {
    return h(Theme.Layout, null, {
      // https://vitepress.dev/guide/extending-default-theme#layout-slots
      "doc-before": () => h(VersionImprimable, { position: "haut" }),
      "doc-after": () => h(VersionImprimable, { position: "bas" }),
    })
  },
  enhanceApp({ app, router, siteData }) {
    app.component("WeeklyTodo", WeeklyTodo);
    app.component("TrajetCartes", TrajetCartes);
    app.component("TrajetAnime", TrajetAnime);
    app.component("EchelleSites", EchelleSites);
    app.component("CoutsAnnees", CoutsAnnees);
    app.component("TriContraintes", TriContraintes);
    app.component("ParcoursLab", ParcoursLab);
    app.component("JaugesPageSpeed", JaugesPageSpeed);
    app.component("BarreNavigateur", BarreNavigateur);
    app.component("TriExigences", TriExigences);
    app.component("PhrasesCachees", PhrasesCachees);
    app.component("MatriceRisques", MatriceRisques);
    app.component("RetourLab01", RetourLab01);
    app.component("TriSources", TriSources);
    app.component("GrillePrix", GrillePrix);
    app.component("ConstatOuRecommandation", ConstatOuRecommandation);
    app.component("CoutTroisAns", CoutTroisAns);
    app.component("NotesCinqQuestions", NotesCinqQuestions);
    app.component("EcrirePourMelanie", EcrirePourMelanie);
    app.component("ChoisirResume", ChoisirResume);
    app.component("OuCaPerdDesPoints", OuCaPerdDesPoints);
    app.component("ChasseFautes", ChasseFautes);
    app.component("QuelFormat", QuelFormat);
    app.component("TexteRemplacement", TexteRemplacement);
    app.component("DossierPatrick", DossierPatrick);
    app.component("MatricielVectoriel", MatricielVectoriel);
    app.component("PerteSansPerte", PerteSansPerte);
    app.component("ComparerQualite", ComparerQualite);
    app.component("EchelleDimensions", EchelleDimensions);
    app.component("VoileContraste", VoileContraste);
    app.component("EstimationTroisChiffres", EstimationTroisChiffres);
    app.component("EntrerDansLeBudget", EntrerDansLeBudget);
    app.component("FigurePoids", FigurePoids);
    app.component("FigureTroisChiffres", FigureTroisChiffres);
    app.component("FigureOublis", FigureOublis);
    app.component("FilDeLaSeance", FilDeLaSeance);
    app.component("FigureEcheancier", FigureEcheancier);
    app.component("FigureDevis", FigureDevis);
    app.component("FigureTroisFacons", FigureTroisFacons);
    app.component("CeQuElleVeut", CeQuElleVeut);
    app.component("FigureUnePhraseDeuxProjets", FigureUnePhraseDeuxProjets);
    app.component("FigureTroisSortes", FigureTroisSortes);
    app.component("FigureRecit", FigureRecit);
    app.component("FigureDeLaQuestionAuRapport", FigureDeLaQuestionAuRapport);
    app.component("FigureTroisComparaisons", FigureTroisComparaisons);
    app.component("FigureProfils", FigureProfils);
    app.component("FigureDeLaReponseAuRecit", FigureDeLaReponseAuRecit);
    app.component("FigureCinqDefauts", FigureCinqDefauts);
    app.component("RecitsDeMelanie", RecitsDeMelanie);
    app.component("FigureParcours", FigureParcours);
    app.component("ParcoursEnDesordre", ParcoursEnDesordre);
    app.component("FigureAccroches", FigureAccroches);
    app.component("FormulaireTropLong", FormulaireTropLong);
    app.component("FigureEtSi", FigureEtSi);
    app.component("FigureQuatrePiles", FigureQuatrePiles);
    app.component("LigneDuPremierMars", LigneDuPremierMars);
    app.component("ReglesInterface", ReglesInterface);
    app.component("FigureGrilleMaquettes", FigureGrilleMaquettes);
    app.component("JaimePasOuCaMarche", JaimePasOuCaMarche);
  }
}

