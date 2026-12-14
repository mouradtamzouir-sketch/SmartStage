const API_URL = 'http://localhost:3000/stages';

export interface Stage {
  id?: number;
  titre: string;
  entreprise: string;
  ville: string;
  domaine: string;
  duree: string;
  description: string;
}

export async function getStages(): Promise<Stage[]> {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error('Erreur de chargement');
  return response.json();
}

export async function getStageById(id: number): Promise<Stage | null> {
  const response = await fetch(`${API_URL}/${id}`);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error('Erreur de chargement');
  return response.json();
}

export async function createStage(stageData: Omit<Stage, 'id'>): Promise<Stage> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(stageData),
  });
  if (!response.ok) throw new Error("Erreur lors de l'ajout");
  return response.json();
}

export async function deleteStage(id: number): Promise<any> {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Erreur lors de la suppression');
  return response.json();
}