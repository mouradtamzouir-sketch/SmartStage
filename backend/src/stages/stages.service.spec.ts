import { NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service';
import { StagesService } from './stages.service';

describe('StagesService', () => {
  let service: StagesService;

  const mockStage = {
    id: 1,
    titre: 'Développeur Full Stack',
    entreprise: 'AtlasTech',
    ville: 'Casablanca',
    domaine: 'Développement Web',
    duree: '3 mois',
    description: 'Développement React et NestJS.',
  };

  const mockPrisma = {
    stage: {
      findMany: jest.fn(),
      findUnique: jest.fn(),
      create: jest.fn(),
      update: jest.fn(),
      delete: jest.fn(),
    },
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        StagesService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<StagesService>(StagesService);
  });

  it('retourne toutes les offres', async () => {
    mockPrisma.stage.findMany.mockResolvedValue([mockStage]);
    const result = await service.findAll();
    expect(result).toEqual([mockStage]);
    expect(mockPrisma.stage.findMany).toHaveBeenCalledWith({
      orderBy: { id: 'desc' },
    });
  });

  it('retourne une offre par id', async () => {
    mockPrisma.stage.findUnique.mockResolvedValue(mockStage);
    const result = await service.findOne(1);
    expect(result).toEqual(mockStage);
    expect(mockPrisma.stage.findUnique).toHaveBeenCalledWith({
      where: { id: 1 },
    });
  });

  it("lève NotFoundException si l'offre est introuvable", async () => {
    mockPrisma.stage.findUnique.mockResolvedValue(null);
    await expect(service.findOne(999)).rejects.toThrow(NotFoundException);
  });

  it('filtre les offres par ville', async () => {
    const rabatStage = { ...mockStage, id: 2, ville: 'Rabat' };
    mockPrisma.stage.findMany.mockResolvedValue([rabatStage]);
    const result = await service.findByVille(' Rabat ');
    expect(result).toEqual([rabatStage]);
    expect(mockPrisma.stage.findMany).toHaveBeenCalledWith({
      where: { ville: 'Rabat' },
      orderBy: { id: 'desc' },
    });
  });

  it('crée une nouvelle offre', async () => {
    const payload = {
      titre: mockStage.titre,
      entreprise: mockStage.entreprise,
      ville: mockStage.ville,
      domaine: mockStage.domaine,
      duree: mockStage.duree,
      description: mockStage.description,
    };
    mockPrisma.stage.create.mockResolvedValue(mockStage);
    const result = await service.create(payload);
    expect(result).toEqual(mockStage);
    expect(mockPrisma.stage.create).toHaveBeenCalledWith({ data: payload });
  });

  it('met à jour une offre existante', async () => {
    const updated = { ...mockStage, duree: '6 mois' };
    mockPrisma.stage.findUnique.mockResolvedValue(mockStage);
    mockPrisma.stage.update.mockResolvedValue(updated);

    const result = await service.update(1, { duree: '6 mois' });
    expect(result).toEqual(updated);
    expect(mockPrisma.stage.update).toHaveBeenCalledWith({
      where: { id: 1 },
      data: { duree: '6 mois' },
    });
  });

  it('supprime une offre existante', async () => {
    mockPrisma.stage.findUnique.mockResolvedValue(mockStage);
    mockPrisma.stage.delete.mockResolvedValue(mockStage);

    const result = await service.remove(1);
    expect(result).toEqual(mockStage);
    expect(mockPrisma.stage.delete).toHaveBeenCalledWith({ where: { id: 1 } });
  });
});
