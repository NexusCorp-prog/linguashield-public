
**6. docs/FAQ.md (nuevo)**

```markdown
# ❓ Preguntas Frecuentes

### ¿Mis documentos salen de mi servidor?

**No.** Todo el procesamiento (OCR, análisis, scripts) se realiza localmente dentro de los contenedores Docker. Ni siquiera el equipo de LinguaShield tiene acceso a tus documentos.

### ¿Qué hago si mi licencia expira?

Recibirás un aviso en el panel de administración 15 días antes de la expiración. Puedes renovarla desde el portal de cliente de Stripe o contactando con soporte.

### ¿Puedo cambiar de plan?

Sí. Ve al panel de administración y haz clic en "Gestionar suscripción". Serás redirigido al portal de Stripe donde podrás cambiar de plan.

### ¿Funciona sin conexión a internet?

**Sí**, una vez que los modelos de IA están descargados. Necesitas conexión solo durante la instalación y para las actualizaciones.

### ¿Qué modelos de IA usa LinguaShield?

- **Análisis de contratos**: Mistral 7B
- **Asistente de código**: DeepSeek‑Coder 6.7B (o Qwen 1.5B en plan Standard)
- **Soporte**: Qwen 1.5B y Mistral 7B

### ¿Puedo invitar a otros miembros de mi bufete?

Sí, con el plan **Legal Pro** puedes añadir usuarios ilimitados. Cada uno con su propio perfil y permisos.

### ¿Cómo funciona el sistema de referidos?

Comparte tu código de referido con otros bufetes. Cuando se registren con ese código, ambos recibiréis un mes gratis.

### ¿Es compatible con Windows / macOS / Linux?

LinguaShield se ejecuta en **Docker**, por lo que funciona en cualquier sistema operativo que soporte Docker (Linux, macOS, Windows).

### ¿Hay algún límite de documentos?

Depende de tu plan:
- **Standard**: Hasta 10 análisis al mes.
- **DevSec Pro**: Ilimitado.
- **Legal Pro**: Ilimitado.

### ¿Cómo reporto un bug o vulnerabilidad?

Envía un ticket de soporte con el tipo "Bug" o usa el programa de Bug Bounty. Las vulnerabilidades de seguridad se recompensan según su gravedad.