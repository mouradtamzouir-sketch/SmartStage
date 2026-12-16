export default function StageCard({
  stage,
  onVoirDetails,
  onModifier,
  onDemanderSuppression,
}) {
  return (
    <article
      onClick={() => onVoirDetails(stage.id)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onVoirDetails(stage.id);
        }
      }}
      className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-0.5 hover:border-blue-300 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
    >
      <div>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700">
            {stage.ville}
          </span>
          <span className="inline-flex items-center rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700">
            {stage.duree}
          </span>
        </div>

        <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-blue-700">
          {stage.titre}
        </h3>

        <p className="mt-1.5 text-sm font-medium text-slate-600">
          {stage.entreprise}
        </p>

        <p className="mt-2 inline-block rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700">
          {stage.domaine}
        </p>

        <p className="mt-3 line-clamp-2 text-sm text-slate-500">
          {stage.description}
        </p>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-4">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onVoirDetails(stage.id);
          }}
          className="flex-1 rounded-xl bg-blue-600 px-3 py-2 text-sm font-semibold text-white transition hover:bg-blue-700"
        >
          Voir les détails
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onModifier(stage);
          }}
          className="rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-sm font-semibold text-amber-800 transition hover:bg-amber-100"
        >
          Modifier
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onDemanderSuppression(stage);
          }}
          className="rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100"
        >
          Supprimer
        </button>
      </div>
    </article>
  );
}
