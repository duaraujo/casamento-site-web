# Etapa 1: Build da aplicação Angular
FROM node:18 AS builder
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build -- --configuration production

# Etapa 2: Servir com um servidor HTTP estático
FROM nginx:alpine
COPY --from=builder /app/dist/casamento-site /usr/share/nginx/html

# Remover config default do nginx
RUN rm /etc/nginx/conf.d/default.conf

# Adicionar config personalizada
COPY nginx.conf /etc/nginx/conf.d

# Expõe a porta 8080 (o Cloud Run espera isso)
EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
