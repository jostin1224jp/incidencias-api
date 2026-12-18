# incidencias-api

Microservicio REST en memoria para gestionar incidencias TI.

## Requisitos

- Node.js 18 o superior

## Instalacion

```bash
npm install
```

## Ejecucion

```bash
npm start
```

El puerto puede configurarse con `PORT`:

```bash
set PORT=3001
npm start
```

## Endpoints

- `GET /api/health`
- `GET /api/incidencias`
- `GET /api/incidencias?estado=abierta`
- `GET /api/incidencias?categoria=red`
- `GET /api/incidencias/:id`
- `POST /api/incidencias`
- `PUT /api/incidencias/:id`

Ejemplo de creación:

```json
{
  "titulo": "Impresora no imprime",
  "categoria": "hardware",
  "prioridad": "media"
}
```
