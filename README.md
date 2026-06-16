# Freelance Services API

API NestJS para registrar freelancers y publicar servicios profesionales.

## Requisitos

- Node.js 20+
- PostgreSQL 16+ (o Docker)

## Configuración

1. Copiar `.env.example` a `.env` y completar las variables.
2. Levantar PostgreSQL: `docker compose up -d`
3. Instalar dependencias: `npm install`
4. Iniciar en desarrollo: `npm run start:dev`
5. Poblar la base de datos: `npm run seed`
6. Swagger: http://localhost:3000/api

## Seed (datos iniciales)

El comando `npm run seed` crea freelancers y servicios de ejemplo.

| Email | Contraseña | Nombre |
|-------|------------|--------|
| ana.design@freelancehub.com | ana123 | Ana García |
| carlos.dev@freelancehub.com | carlos123 | Carlos Méndez |
| lucia.marketing@freelancehub.com | lucia123 | Lucía Fernández |
| diego.write@freelancehub.com | diego123 | Diego Ramírez |

Incluye 8 servicios en las categorías Diseño, Desarrollo, Marketing y Redacción.
