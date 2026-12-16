export default function ConfirmDeleteModal({
  stage,
  deleting,
  onAnnuler,
  onConfirmer,
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
      onClick={onAnnuler}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-lg font-bold text-slate-900">
          Confirmer la suppression
        </h3>
        <p className="mt-2 text-sm text-slate-600">
          Voulez-vous vraiment supprimer l&apos;offre{' '}
          <strong className="text-slate-900">{stage.titre}</strong> chez{' '}
          <strong className="text-slate-900">{stage.entreprise}</strong> ? Cette
          action est irréversible.
        </p>

        <div className="mt-6 flex justify-end gap-3">
          <button
            type="button"
            onClick={onAnnuler}
            disabled={deleting}
            className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
          >
            Annuler
          </button>
          <button
            type="button"
            onClick={() => void onConfirmer()}
            disabled={deleting}
            className="rounded-xl bg-red-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-700 disabled:opacity-50"
          >
            {deleting ? 'Suppression...' : 'Confirmer la suppression'}
          </button>
        </div>
      </div>
    </div>
  );
}
