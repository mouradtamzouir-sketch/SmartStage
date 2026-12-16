import { BadRequestException } from '@nestjs/common';
import { CreateStageDto } from './dto/create-stage.dto';
import { UpdateStageDto } from './dto/update-stage.dto';

interface FieldRule {
  label: string;
  maxLength?: number;
}

const STAGE_FIELD_RULES: Record<keyof CreateStageDto, FieldRule> = {
  titre: { label: 'Le titre', maxLength: 150 },
  entreprise: { label: "L'entreprise", maxLength: 100 },
  ville: { label: 'La ville', maxLength: 100 },
  domaine: { label: 'Le domaine', maxLength: 100 },
  duree: { label: 'La durée', maxLength: 50 },
  description: { label: 'La description' },
};

/**
 * Valide et nettoie les données d'une offre de stage selon les contraintes Prisma.
 */
export function validateStagePayload(
  payload: unknown,
  isPartial: true,
): UpdateStageDto;
export function validateStagePayload(
  payload: unknown,
  isPartial?: false,
): CreateStageDto;
export function validateStagePayload(
  payload: unknown,
  isPartial = false,
): CreateStageDto | UpdateStageDto {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new BadRequestException(
      'Le corps de la requête doit être un objet JSON valide.',
    );
  }

  const record = payload as Record<string, unknown>;
  const cleaned: Partial<CreateStageDto> = {};
  const errors: string[] = [];

  for (const key of Object.keys(STAGE_FIELD_RULES) as Array<
    keyof CreateStageDto
  >) {
    const rule = STAGE_FIELD_RULES[key];
    const rawValue = record[key];

    if (rawValue === undefined) {
      if (!isPartial) {
        errors.push(`${rule.label} est obligatoire.`);
      }
      continue;
    }

    if (typeof rawValue !== 'string') {
      errors.push(`${rule.label} doit être une chaîne de caractères.`);
      continue;
    }

    const trimmed = rawValue.trim();
    if (trimmed.length === 0) {
      errors.push(`${rule.label} ne peut pas être vide.`);
      continue;
    }

    if (rule.maxLength && trimmed.length > rule.maxLength) {
      errors.push(
        `${rule.label} ne doit pas dépasser ${rule.maxLength} caractères.`,
      );
      continue;
    }

    cleaned[key] = trimmed;
  }

  if (errors.length > 0) {
    throw new BadRequestException(errors);
  }

  if (isPartial && Object.keys(cleaned).length === 0) {
    throw new BadRequestException(
      'Au moins un champ à modifier doit être fourni.',
    );
  }

  return cleaned;
}
