import { ApiProperty } from '@nestjs/swagger';
import {
  IsNotEmpty,
  IsNumber,
  IsPositive,
  IsString,
  MinLength,
} from 'class-validator';

export class CreateServiceDto {
  @ApiProperty({ example: 'Diseño de logo profesional' })
  @IsString()
  @IsNotEmpty()
  title!: string;

  @ApiProperty({ example: 'Diseño' })
  @IsString()
  @IsNotEmpty()
  category!: string;

  @ApiProperty({ example: 'Incluye 3 propuestas y entrega en PNG/SVG' })
  @IsString()
  @MinLength(10)
  description!: string;

  @ApiProperty({ example: 120 })
  @IsNumber()
  @IsPositive()
  price!: number;
}
