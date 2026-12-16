export default function StageDetailModal({
  stage,
  onFermer,
  onModifier,
  onDemanderSuppression,
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={onFermer}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-slate-100 pb-4">
          <div>
            <span className="mb-2 inline-block rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-800">
              {stage.ville}
            </span>
            <h3 className="text-2xl font-bold text-slate-900">{stage.titre}</h3>
          </div>
          <button
            type="button"
            onClick={onFermer}
            className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            aria-label="Fermer les détails"
          >
            ✕
          </button>
        </div>

        <div className="space-y-3 py-6">
          <p className="text-sm text-slate-600">
            <strong>Entreprise :</strong> {stage.entreprise}
          </p>
          <p className="text-sm text-slate-600">
            <strong>Domaine :</strong> {stage.domaine}
          </p>
          <p className="text-sm text-slate-600">
            <strong>Durée :</strong> {stage.duree}
          </p>
          <div className="pt-2">
            <h4 className="mb-2 text-xs font-semibold tracking-wider text-slate-500 uppercase">
              Description du poste
            </h4>
            <p className="whitespace-pre-line leading-relaxed text-slate-700">
              {stage.description}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                onFermer();
                onModifier(stage);
              }}
              className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-800 transition hover:bg-amber-100"
            >
              Modifier
            </button>
            <button
              type="button"
              onClick={() => {
                onFermer();
                onDemanderSuppression(stage);
              }}
              className="rounded-xl border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100"
            >
              Supprimer
            </button>
          </div>

          <button
            type="button"
            onClick={onFermer}
            className="rounded-xl bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}
