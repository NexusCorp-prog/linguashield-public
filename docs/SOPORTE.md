
**4. docs/SOPORTE.md (actualizar si existe, crear si no)**

```markdown
# 🧠 Sistema de Soporte Automatizado

El soporte de LinguaShield combina IA local y atención humana para resolver incidencias sin comprometer la privacidad de los documentos del cliente.

## 📊 Niveles de soporte

| Nivel | Descripción | Quién responde | % Esperado |
|-------|-------------|----------------|------------|
| **N0** | Preguntas frecuentes y configuración básica | Chatbot con Mistral 7B | 60‑70 % |
| **N1** | Problemas técnicos que requieren diagnóstico | Agente humano + asistente IA | 20‑25 % |
| **N2** | Bugs confirmados, incidencias de seguridad | Ingeniero de soporte / Fundador | 5‑10 % |

## 🔄 Flujo de un ticket

1. El cliente envía un ticket mediante el formulario de soporte o el endpoint `POST /api/v1/support/ticket`.
2. Un clasificador basado en **Qwen 1.5B** asigna el nivel N0, N1 o N2.
3. - **N0**: Mistral 7B responde automáticamente basándose en la documentación del producto.
   - **N1**: DeepSeek‑Coder (o Qwen, según el plan) genera un script de diagnóstico seguro. El agente humano lo ejecuta y envía la solución al cliente.
   - **N2**: El ticket se escala al equipo de ingeniería. Se documenta la resolución y se actualiza la base de conocimiento del N0.

## 🧠 Modelos utilizados

| Modelo | Uso | Ubicación |
|--------|-----|-----------|
| Qwen 1.5B | Clasificador de tickets (N0/N1/N2) | Backend |
| Mistral 7B | Respuesta automática (N0) | Backend (llamada a Ollama) |
| DeepSeek‑Coder 6.7B / Qwen 7B | Asistente de diagnóstico (N1) | Backend (llamada a Ollama) |

## 🛡️ Privacidad

- Todos los modelos se ejecutan localmente en el servidor del cliente.
- Los scripts generados se ejecutan en un sandbox sin acceso a internet.
- El contenido de los tickets nunca se envía a servicios externos.