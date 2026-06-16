import { Body, Controller, Post, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import {
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from '@nestjs/swagger';
import { CreateServiceDto } from './dto/create-service.dto';
import { ServicesService } from './services.service';

@ApiTags('Services')
@Controller('services')
export class ServicesController {
  constructor(private readonly servicesService: ServicesService) {}

  @Post()
  @UseGuards(AuthGuard('jwt'))
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Publicar servicio (requiere JWT)' })
  @ApiResponse({ status: 201, description: 'Servicio creado' })
  @ApiResponse({ status: 401, description: 'No autenticado' })
  create(
    @Req() req: { user: { id: number; email: string } },
    @Body() dto: CreateServiceDto,
  ) {
    return this.servicesService.create(req.user.id, dto);
  }
}
