# ── Etapa única: Servidor Nginx ──
FROM nginx:alpine

# Instalar openssl para healthcheck (opcional)
RUN apk add --no-cache openssl

# Copiar los archivos construidos LOCALMENTE
COPY frontend/dist /usr/share/nginx/html

# Copiar configuración de Nginx y entrypoint
COPY frontend/nginx.conf /etc/nginx/conf.d/default.conf
COPY frontend/entrypoint.sh /entrypoint.sh
RUN chmod +x /entrypoint.sh

EXPOSE 80 443

ENTRYPOINT ["/entrypoint.sh"]
CMD ["nginx", "-g", "daemon off;"]