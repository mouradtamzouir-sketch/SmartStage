import { useState } from 'react';

export default function StageFormModal({
  stageInitial,
  villesDisponibles,
  submitting,
  onFermer,
  onSoumettre,
}) {
  const estEdition = stageInitial !== null;

  const [titre, setTitre] = useState(stageInitial?.titre ?? '');
  const [entreprise, setEntreprise] = useState(stageInitial?.entreprise ?? '');
  const [ville, setVille] = useState(
    stageInitial?.ville ?? villesDisponibles[0] ?? 'Casablanca',
  );
  const [domaine, setDomaine] = useState(
    stageInitial?.domaine ?? 'Développement Web',
  );
  const [duree, setDuree] = useState(stageInitial?.duree ?? '3 mois');
  const [description, setDescription] = useState(
    stageInitial?.description ?? '',
  );
  const [validationErreur, setValidationErreur] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();
    const payload = {
      titre: titre.trim(),
      entreprise: entreprise.trim(),
      ville: ville.trim(),
      domaine: domaine.trim(),
      duree: duree.trim(),
      description: description.trim(),
    };

    if (
      !payload.titre ||
      !payload.entreprise ||
      !payload.ville ||
      !payload.domaine ||
      !payload.duree ||
      !payload.description
    ) {
      setValidationErreur('Tous les champs sont obligatoires.');
      return;
    }

    setValidationErreur('');
    await onSoumettre(payload);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={onFermer}
    >
      <div
        className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-4">
          <h3 className="text-xl font-bold text-slate-900">
            {estEdition
              ? "Modifier l'offre de stage"
              : 'Créer une nouvelle offre de stage'}
          </h3>
          <button
            type="button"
            onClick={onFermer}
            disabled={submitting}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            aria-label="Fermer le formulaire"
          >
            ✕
          </button>
        </div>

        {validationErreur && (
          <div className="mb-4 rounded-xl border border-red-200 bg-red-50 p-3 text-sm font-medium text-red-700">
            {validationErreur}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Titre du poste
              </label>
              <input
                type="text"
                maxLength={150}
                placeholder="Ex: Développeur Full Stack React"
                value={titre}
                onChange={(e) => setTitre(e.target.value)}
                required
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Entreprise
              </label>
              <input
                type="text"
                maxLength={100}
                placeholder="Ex: AtlasTech Solutions"
                value={entreprise}
                onChange={(e) => setEntreprise(e.target.value)}
                required
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Ville
              </label>
              <input
                type="text"
                list="villes-suggestions"
                maxLength={100}
                placeholder="Ex: Casablanca, Rabat..."
                value={ville}
                onChange={(e) => setVille(e.target.value)}
                required
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
              <datalist id="villes-suggestions">
                {villesDisponibles.map((v) => (
                  <option key={v} value={v} />
                ))}
              </datalist>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Domaine
              </label>
              <input
                type="text"
                maxLength={100}
                placeholder="Ex: Développement Web"
                value={domaine}
                onChange={(e) => setDomaine(e.target.value)}
                required
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                Durée
              </label>
              <input
                type="text"
                maxLength={50}
                placeholder="Ex: 3 mois"
                value={duree}
                onChange={(e) => setDuree(e.target.value)}
                required
                className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-sm font-medium text-slate-700">
              Description détaillée
            </label>
            <textarea
              placeholder="Décrivez les missions, compétences requises et objectifs..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              rows={4}
              className="w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onFermer}
              disabled={submitting}
              className="rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-xl bg-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 disabled:opacity-50"
            >
              {submitting
                ? 'Enregistrement...'
                : estEdition
                  ? 'Enregistrer les modifications'
                  : "Publier l'offre"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
