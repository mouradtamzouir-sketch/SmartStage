import { Injectable, NotFoundException } from '@nestjs/common';
import { Stage } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreateStageDto } from './dto/create-stage.dto';
import { UpdateStageDto } from './dto/update-stage.dto';

/**
 * Service métier pour la gestion CRUD et le filtrage des offres de stage.
 */
@Injectable()
export class StagesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll(): Promise<Stage[]> {
    return this.prisma.stage.findMany({
      orderBy: { id: 'desc' },
    });
  }

  async findOne(id: number): Promise<Stage> {
    const stage = await this.prisma.stage.findUnique({ where: { id } });
    if (!stage) {
      throw new NotFoundException(`Offre de stage #${id} introuvable.`);
    }
    return stage;
  }

  findByVille(ville: string): Promise<Stage[]> {
    return this.prisma.stage.findMany({
      where: { ville: ville.trim() },
      orderBy: { id: 'desc' },
    });
  }

  create(data: CreateStageDto): Promise<Stage> {
    return this.prisma.stage.create({ data });
  }

  async update(id: number, data: UpdateStageDto): Promise<Stage> {
    await this.findOne(id);
    return this.prisma.stage.update({
      where: { id },
      data,
    });
  }

  async remove(id: number): Promise<Stage> {
    await this.findOne(id);
    return this.prisma.stage.delete({
      where: { id },
    });
  }
}
