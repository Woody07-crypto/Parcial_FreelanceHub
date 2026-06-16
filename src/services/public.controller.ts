import { Controller, Get } from '@nestjs/common';
import { ApiOperation, ApiResponse, ApiTags } from '@nestjs/swagger';
import { ServicesService } from './services.service';

@ApiTags('Public')
@Controller('public')
export class PublicController {
  constructor(private readonly servicesService: ServicesService) {}

  @Get('services')
  @ApiOperation({ summary: 'Listar todos los servicios (público)' })
  @ApiResponse({ status: 200, description: 'Catálogo de servicios' })
  findAll() {
    return this.servicesService.findAllPublic();
  }
}
