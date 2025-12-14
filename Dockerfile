# Usamos una imagen base ligera de Nginx
FROM nginx:alpine

# Copiamos nuestros archivos al directorio predeterminado de Nginx
COPY . /usr/share/nginx/html

# Exponemos el puerto 80 (el estándar web)
EXPOSE 80

# Nginx se inicia automáticamente, no necesitamos CMD extra