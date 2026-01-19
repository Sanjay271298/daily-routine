import { BadRequestException, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { ValidationError } from 'class-validator';
import { AppModule } from './app.module';

type FieldError = {
  field: string;
  errors: string[];
};

function flattenValidationErrors(
  errors: ValidationError[],
  parentPath = '',
): FieldError[] {
  const collected: FieldError[] = [];

  for (const error of errors) {
    const field = parentPath
      ? `${parentPath}.${error.property}`
      : error.property;
    if (error.constraints) {
      collected.push({ field, errors: Object.values(error.constraints) });
    }
    if (error.children && error.children.length > 0) {
      collected.push(...flattenValidationErrors(error.children, field));
    }
  }

  return collected;
}

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  const port = Number(process.env.PORT) || 3000;
  const swaggerConfig = new DocumentBuilder()
    .setTitle('Daily Routine API')
    .setDescription('API documentation for the Daily Routine app')
    .setVersion('1.0')
    .build();
  const swaggerDocument = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('docs', app, swaggerDocument);
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      transformOptions: { enableImplicitConversion: true },
      whitelist: true,
      forbidNonWhitelisted: true,
      exceptionFactory: (errors) =>
        new BadRequestException({
          statusCode: 400,
          message: 'Validation failed',
          errors: flattenValidationErrors(errors),
        }),
    }),
  );
  await app.listen(port);
  const appUrl = await app.getUrl();
  console.log(`Server running at ${appUrl}`);
  console.log(`Swagger docs at ${appUrl}/docs`);
}
void bootstrap();
