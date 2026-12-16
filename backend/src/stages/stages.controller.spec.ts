import { BadRequestException, NotFoundException } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { StagesController } from './stages.controller';
import { StagesService } from './stages.service';

describe('StagesController', () => {
  let controller: StagesController;

  const mockStage = {
    id: 1,
    titre: 'Développeur React',
    entreprise: 'WebTech',
    ville: 'Rabat',
    domaine: 'Développement Web',
    duree: '4 mois',
    description: 'Création de composants React.',
  };

  const mockService = {
    findAll: jest.fn(),
    findOne: jest.fn(),
    findByVille: jest.fn(),
    create: jest.fn(),
    update: jest.fn(),
    remove: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();
    const module: TestingModule = await Test.createTestingModule({
      controllers: [StagesController],
      providers: [{ provide: StagesService, useValue: mockService }],
    }).compile();

    controller = module.get<StagesController>(StagesController);
  });

  it('délègue findAll au service', async () => {
    mockService.findAll.mockResolvedValue([mockStage]);
    await expect(controller.findAll()).resolves.toEqual([mockStage]);
  });

  it('délègue findByVille au service', async () => {
    mockService.findByVille.mockResolvedValue([mockStage]);
    await expect(controller.findByVille('Rabat')).resolves.toEqual([mockStage]);
    expect(mockService.findByVille).toHaveBeenCalledWith('Rabat');
  });

  it('délègue findOne au service et propage NotFoundException', async () => {
    mockService.findOne.mockRejectedValue(new NotFoundException());
    await expect(controller.findOne(999)).rejects.toThrow(NotFoundException);
  });

  it('valide et crée une offre', async () => {
    mockService.create.mockResolvedValue(mockStage);
    const result = await controller.create({
      titre: '  Développeur React  ',
      entreprise: 'WebTech',
      ville: 'Rabat',
      domaine: 'Développement Web',
      duree: '4 mois',
      description: 'Création de composants React.',
    });
    expect(result).toEqual(mockStage);
    expect(mockService.create).toHaveBeenCalledWith({
      titre: 'Développeur React',
      entreprise: 'WebTech',
      ville: 'Rabat',
      domaine: 'Développement Web',
      duree: '4 mois',
      description: 'Création de composants React.',
    });
  });

  it('rejette un payload invalide à la création', () => {
    expect(() => controller.create({ titre: '' })).toThrow(BadRequestException);
  });

  it('valide et met à jour une offre', async () => {
    const updated = { ...mockStage, ville: 'Casablanca' };
    mockService.update.mockResolvedValue(updated);
    await expect(
      controller.update(1, { ville: 'Casablanca' }),
    ).resolves.toEqual(updated);
  });

  it('délègue remove au service', async () => {
    mockService.remove.mockResolvedValue(mockStage);
    await expect(controller.remove(1)).resolves.toEqual(mockStage);
  });
});
