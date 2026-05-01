# Stage 1: Build
FROM node:22-alpine AS build

ARG PUBLIC_GALLERY_JSON_URL
ENV PUBLIC_GALLERY_JSON_URL=$PUBLIC_GALLERY_JSON_URL

ARG PUBLIC_GA_ID
ENV PUBLIC_GA_ID=$PUBLIC_GA_ID

WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:alpine AS runtime

COPY nginx.conf /etc/nginx/nginx.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]