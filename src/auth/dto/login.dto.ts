import { ApiProperty } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
    @ApiProperty({ example: 'ana.design@freelancehub.com' })
    @IsEmail()
    email!: string;
  
    @ApiProperty({ example: 'ana123' })
    @IsString()
    @IsNotEmpty()
    password!: string;
  }