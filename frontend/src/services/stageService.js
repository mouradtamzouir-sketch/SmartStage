const API_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:3000/stages';

async function parseErrorMessage(response, fallback) {
  try {
    const data = await response.json();
    if (Array.isArray(data?.message)) {
      return data.message.join(' ');
    }
    if (typeof data?.message === 'string' && data.message.trim().length > 0) {
      return data.message;
    }
  } catch {
    // Réponse non JSON
  }
  return fallback;
}

async function handleResponse(response, fallback) {
  if (!response.ok) {
    throw new Error(await parseErrorMessage(response, fallback));
  }
  return response.json();
}

export async function getStages() {
  const response = await fetch(API_URL);
  return handleResponse(response, 'Impossible de charger les offres de stage.');
}

export async function getStageById(id) {
  const response = await fetch(`${API_URL}/${id}`);
  if (response.status === 404) {
    return null;
  }
  return handleResponse(
    response,
    "Impossible de charger les détails de l'offre.",
  );
}

export async function getStagesByVille(ville) {
  const response = await fetch(
    `${API_URL}/ville/${encodeURIComponent(ville)}`,
  );
  return handleResponse(
    response,
    'Impossible de filtrer les offres par ville.',
  );
}

export async function createStage(stageData) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(stageData),
  });
  return handleResponse(
    response,
    "Erreur lors de l'ajout de l'offre de stage.",
  );
}

export async function updateStage(id, stageData) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(stageData),
  });
  return handleResponse(
    response,
    "Erreur lors de la modification de l'offre de stage.",
  );
}

export async function deleteStage(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  return handleResponse(
    response,
    "Erreur lors de la suppression de l'offre de stage.",
  );
}
