import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // --- Swagger configuration ---
  const config = new DocumentBuilder()
    .setTitle('Talynk API') // API title
    .setDescription('API documentation for the Talynk backend') // Description
    .setVersion('1.0') // Version
    .addTag('users') // Optional: tags for modules
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);
  // ------------------------------

  await app.listen(3000);
}
bootstrap();
