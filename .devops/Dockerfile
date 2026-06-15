# Stage 1: Build the React/Vite application
FROM node:20-alpine AS build
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

COPY . .
RUN npm run build

# Stage 2: Nginx for static hosting
FROM nginx:alpine AS production

RUN apk update && \
    apk upgrade --no-cache && \
    apk add --no-cache \
    libpng \
    zlib \
    libexpat
    
COPY nginx/default.conf /etc/nginx/conf.d/default.conf
COPY --from=build --chown=nginx:nginx /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

