import { ValidationPipe } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import { DocumentBuilder, SwaggerModule } from "@nestjs/swagger";
import { AppModule } from "./app.module";

async function bootstrap() {
    const app = await NestFactory.create(AppModule);
  
    // 1. Validación global (no es Swagger, pero va aquí)
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
  
    // 2. Configuración GLOBAL de Swagger 
    const config = new DocumentBuilder()
      .setTitle('FreelanceHub API')
      .setVersion('1.0')                    
      .setDescription('API de freelancers')   
      .addBearerAuth(
        { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' },
        'JWT-auth',
      )
      .addTag('Auth')
      .addTag('Public')
      .addTag('Services')
      .build();
  
    const document = SwaggerModule.createDocument(app, config);
    SwaggerModule.setup('api', app, document);  // → http://localhost:3000/api
  
    await app.listen(3000);
  }
  bootstrap();