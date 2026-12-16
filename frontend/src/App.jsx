import { useCallback, useEffect, useMemo, useState } from 'react';
import ConfirmDeleteModal from './components/ConfirmDeleteModal';
import Header from './components/Header';
import StageCard from './components/StageCard';
import StageDetailModal from './components/StageDetailModal';
import StageFormModal from './components/StageFormModal';
import { VILLES_PAR_DEFAUT } from './data/villes';
import img from './img/logo.webp';
import {
  createStage,
  deleteStage,
  getStageById,
  getStages,
  updateStage,
} from './services/stageService';

export default function App() {
  const [stages, setStages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadErreur, setLoadErreur] = useState('');
  const [actionErreur, setActionErreur] = useState('');
  const [succes, setSucces] = useState('');

  const [recherche, setRecherche] = useState('');
  const [ville, setVille] = useState('');
  const [tri, setTri] = useState('recent');

  const [stageSelectionne, setStageSelectionne] = useState(null);
  const [formulaireOuvert, setFormulaireOuvert] = useState(false);
  const [stageEnEdition, setStageEnEdition] = useState(null);
  const [stageASupprimer, setStageASupprimer] = useState(null);

  const [submitting, setSubmitting] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const chargerStages = useCallback(async () => {
    setLoading(true);
    setLoadErreur('');
    try {
      const data = await getStages();
      setStages(data);
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Impossible de charger les offres. Vérifiez que le serveur NestJS est démarré.';
      setLoadErreur(message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let actif = true;
    async function init() {
      try {
        const data = await getStages();
        if (actif) {
          setStages(data);
          setLoadErreur('');
        }
      } catch (err) {
        if (actif) {
          const message =
            err instanceof Error
              ? err.message
              : 'Impossible de charger les offres. Vérifiez que le serveur NestJS est démarré.';
          setLoadErreur(message);
        }
      } finally {
        if (actif) {
          setLoading(false);
        }
      }
    }
    void init();
    return () => {
      actif = false;
    };
  }, []);

  const villesDisponibles = useMemo(() => {
    const ensemble = new Set(VILLES_PAR_DEFAUT);
    for (const s of stages) {
      if (s.ville?.trim()) {
        ensemble.add(s.ville.trim());
      }
    }
    return Array.from(ensemble).sort((a, b) => a.localeCompare(b, 'fr'));
  }, [stages]);

  const stagesFiltres = useMemo(() => {
    const texte = recherche.trim().toLowerCase();
    return stages
      .filter((stage) => {
        const correspondRecherche =
          texte === '' || stage.titre.toLowerCase().includes(texte);
        const correspondVille = ville === '' || stage.ville === ville;
        return correspondRecherche && correspondVille;
      })
      .sort((a, b) => {
        if (tri === 'alphabetique') {
          return a.titre.localeCompare(b.titre, 'fr');
        }
        return b.id - a.id;
      });
  }, [stages, recherche, ville, tri]);

  async function voirDetails(id) {
    setActionErreur('');
    try {
      const stage = await getStageById(id);
      if (!stage) {
        setActionErreur(
          `L'offre #${id} est introuvable (elle a peut-être été supprimée).`,
        );
        await chargerStages();
        return;
      }
      setStageSelectionne(stage);
    } catch (err) {
      setActionErreur(
        err instanceof Error
          ? err.message
          : 'Erreur lors de la récupération des détails.',
      );
    }
  }

  function ouvrirCreation() {
    setActionErreur('');
    setStageEnEdition(null);
    setFormulaireOuvert(true);
  }

  function ouvrirEdition(stage) {
    setActionErreur('');
    setStageEnEdition(stage);
    setFormulaireOuvert(true);
  }

  async function soumettreFormulaire(data) {
    setSubmitting(true);
    setActionErreur('');
    try {
      if (stageEnEdition) {
        await updateStage(stageEnEdition.id, data);
        setSucces(`L'offre "${data.titre}" a été modifiée avec succès.`);
      } else {
        await createStage(data);
        setSucces(`L'offre "${data.titre}" a été ajoutée avec succès.`);
      }
      setFormulaireOuvert(false);
      setStageEnEdition(null);
      await chargerStages();
    } catch (err) {
      setActionErreur(
        err instanceof Error
          ? err.message
          : "Erreur lors de l'enregistrement de l'offre.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function confirmerSuppression() {
    if (!stageASupprimer) return;
    setDeleting(true);
    setActionErreur('');
    try {
      const titreSupprime = stageASupprimer.titre;
      await deleteStage(stageASupprimer.id);
      if (stageSelectionne?.id === stageASupprimer.id) {
        setStageSelectionne(null);
      }
      setStageASupprimer(null);
      setSucces(`L'offre "${titreSupprime}" a été supprimée avec succès.`);
      await chargerStages();
    } catch (err) {
      setActionErreur(
        err instanceof Error
          ? err.message
          : "Erreur lors de la suppression de l'offre.",
      );
    } finally {
      setDeleting(false);
    }
  }

  function reinitialiserFiltres() {
    setRecherche('');
    setVille('');
    setTri('recent');
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-800">
      <Header img={img} />

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-800 p-6 text-white shadow-lg sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Plateforme de Stages
            </h2>
            <p className="mt-1 text-sm text-blue-100 sm:text-base">
              Consultez, recherchez, publiez et gérez les offres de stage.
            </p>
          </div>
          <button
            type="button"
            onClick={ouvrirCreation}
            className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-blue-700 shadow-md transition hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-blue-700"
          >
            + Ajouter une offre
          </button>
        </div>

        {succes && (
          <div className="mb-6 flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-800 shadow-sm">
            <span className="text-sm font-medium">{succes}</span>
            <button
              type="button"
              onClick={() => setSucces('')}
              className="px-2 font-bold text-emerald-600 hover:text-emerald-900"
              aria-label="Fermer la notification"
            >
              ✕
            </button>
          </div>
        )}

        {actionErreur && (
          <div className="mb-6 flex items-center justify-between rounded-xl border border-red-200 bg-red-50 p-4 text-red-700 shadow-sm">
            <span className="text-sm font-medium">{actionErreur}</span>
            <button
              type="button"
              onClick={() => setActionErreur('')}
              className="px-2 font-bold text-red-500 hover:text-red-800"
              aria-label="Fermer l'erreur"
            >
              ✕
            </button>
          </div>
        )}

        <div className="mb-6 grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500 uppercase">
              Recherche par titre
            </label>
            <input
              value={recherche}
              onChange={(e) => setRecherche(e.target.value)}
              placeholder="Rechercher un stage..."
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500 uppercase">
              Filtrer par ville
            </label>
            <select
              value={ville}
              onChange={(e) => setVille(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              <option value="">Toutes les villes</option>
              {villesDisponibles.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-500 uppercase">
              Trier par
            </label>
            <select
              value={tri}
              onChange={(e) => setTri(e.target.value)}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              <option value="recent">Plus récentes</option>
              <option value="alphabetique">Ordre alphabétique</option>
            </select>
          </div>

          <div className="flex items-end">
            <button
              type="button"
              onClick={reinitialiserFiltres}
              disabled={!recherche && !ville && tri === 'recent'}
              className="w-full rounded-xl border border-slate-300 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Réinitialiser
            </button>
          </div>
        </div>

        {loading && (
          <div className="flex items-center justify-center py-16">
            <div className="h-10 w-10 animate-spin rounded-full border-b-2 border-blue-600" />
            <span className="ml-3 font-medium text-slate-600">
              Chargement des offres...
            </span>
          </div>
        )}

        {!loading && loadErreur && (
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center shadow-sm">
            <p className="font-semibold text-red-800">{loadErreur}</p>
            <p className="mt-1 text-sm text-red-600">
              Assurez-vous que le backend NestJS tourne sur http://localhost:3000
              et que MySQL est démarré.
            </p>
            <button
              type="button"
              onClick={() => void chargerStages()}
              className="mt-4 rounded-xl bg-red-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
            >
              Réessayer
            </button>
          </div>
        )}

        {!loading && !loadErreur && (
          <>
            <div className="mb-4 flex items-center justify-between">
              <span className="text-sm font-semibold text-slate-600">
                {stagesFiltres.length} offre
                {stagesFiltres.length > 1 ? 's' : ''} trouvée
                {stagesFiltres.length > 1 ? 's' : ''}
              </span>
            </div>

            {stagesFiltres.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center shadow-sm">
                <p className="text-lg font-medium text-slate-700">
                  Aucune offre ne correspond à vos critères.
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  Essayez de modifier vos filtres ou ajoutez une nouvelle offre.
                </p>
              </div>
            ) : (
              <section className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {stagesFiltres.map((stage) => (
                  <StageCard
                    key={stage.id}
                    stage={stage}
                    onVoirDetails={(id) => void voirDetails(id)}
                    onModifier={ouvrirEdition}
                    onDemanderSuppression={setStageASupprimer}
                  />
                ))}
              </section>
            )}
          </>
        )}

        {stageSelectionne && (
          <StageDetailModal
            stage={stageSelectionne}
            onFermer={() => setStageSelectionne(null)}
            onModifier={ouvrirEdition}
            onDemanderSuppression={setStageASupprimer}
          />
        )}

        {formulaireOuvert && (
          <StageFormModal
            key={stageEnEdition ? `edit-${stageEnEdition.id}` : 'create'}
            stageInitial={stageEnEdition}
            villesDisponibles={villesDisponibles}
            submitting={submitting}
            onFermer={() => {
              setFormulaireOuvert(false);
              setStageEnEdition(null);
            }}
            onSoumettre={soumettreFormulaire}
          />
        )}

        {stageASupprimer && (
          <ConfirmDeleteModal
            stage={stageASupprimer}
            deleting={deleting}
            onAnnuler={() => setStageASupprimer(null)}
            onConfirmer={confirmerSuppression}
          />
        )}
      </main>
    </div>
  );
}
