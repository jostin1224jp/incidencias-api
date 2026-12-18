# Pruebas manuales con curl

Servidor:

```bash
npm start
```

## 1. Salud

```bash
curl http://localhost:3000/api/health
```

## 2. Listado filtrado

```bash
curl "http://localhost:3000/api/incidencias?estado=abierta"
curl "http://localhost:3000/api/incidencias?categoria=software"
```

## 3. Consulta por ID

```bash
curl http://localhost:3000/api/incidencias/1
```

## 4. Creacion exitosa

```bash
curl -X POST http://localhost:3000/api/incidencias ^
  -H "Content-Type: application/json" ^
  -d "{\"titulo\":\"Impresora no imprime\",\"categoria\":\"hardware\",\"prioridad\":\"media\"}"
```

## 5. Error de validacion

```bash
curl -X POST http://localhost:3000/api/incidencias ^
  -H "Content-Type: application/json" ^
  -d "{\"titulo\":\"uno\",\"categoria\":\"otra\",\"prioridad\":\"critica\"}"
```

## 6. Actualizacion

```bash
curl -X PUT http://localhost:3000/api/incidencias/1 ^
  -H "Content-Type: application/json" ^
  -d "{\"prioridad\":\"baja\",\"estado\":\"resuelta\"}"
```

## 7. Consulta inexistente

```bash
curl http://localhost:3000/api/incidencias/999
```
