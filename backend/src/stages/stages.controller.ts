import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { StagesService } from './stages.service';
import { validateStagePayload } from './stages.validation';

/**
 * Contrôleur REST exposant les routes /stages.
 */
@Controller('stages')
export class StagesController {
  constructor(private readonly service: StagesService) {}

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get('ville/:ville')
  findByVille(@Param('ville') ville: string) {
    return this.service.findByVille(ville);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  create(@Body() body: unknown) {
    const dto = validateStagePayload(body, false);
    return this.service.create(dto);
  }

  @Patch(':id')
  update(@Param('id', ParseIntPipe) id: number, @Body() body: unknown) {
    const dto = validateStagePayload(body, true);
    return this.service.update(id, dto);
  }

  @Delete(':id')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
