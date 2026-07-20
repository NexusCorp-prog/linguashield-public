
**3. docs/ARCHITECTURE.md**

```markdown
# 🏗️ Arquitectura de LinguaShield

## Visión general

LinguaShield sigue una **arquitectura híbrida**: un monolito modular (FastAPI) que maneja la lógica de negocio y la API, y un worker independiente (RQ) que ejecuta las tareas pesadas de inferencia con Ollama. Todo se despliega en un solo servidor del cliente mediante Docker Compose.

## Diagrama de arquitectura

```mermaid
graph TD
    Browser[Navegador]
    Frontend[Frontend<br/>React + Nginx]
    Backend[Backend<br/>FastAPI Monolito<br/>OCR, Licencias, Soporte]
    Worker[Analysis Worker<br/>RQ + Ollama Client]
    Redis[(Redis<br/>Cola de tareas y Pub/Sub)]
    Postgres[(PostgreSQL<br/>+ pgvector)]
    Ollama[Ollama<br/>Modelos IA]

    Browser -->|HTTPS| Frontend
    Frontend -->|Proxy /api| Backend
    Backend -->|Encola tarea| Redis
    Redis -->|Extrae tarea| Worker
    Worker -->|Inferencia| Ollama
    Backend -->|SSE Stream| Browser
    Backend -->|Lectura/Escritura| Postgres