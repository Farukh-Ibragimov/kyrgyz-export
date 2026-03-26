# Stage 1: Build the React/Vite application
FROM node:20-alpine AS build
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

COPY . .
RUN npm run build

# Stage 2: Nginx for static hosting
FROM nginx:alpine AS production

RUN apk add --no-cache libpng=1.6.55-r0 \
    zlib=1.3.2-r0 \
    libexpat=2.7.5-r0

COPY nginx/default.conf /etc/nginx/conf.d/default.conf
COPY --from=build --chown=nginx:nginx /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]

