# Build stage
FROM node:20-alpine AS build

# Build arguments for environment variables
ARG PUBLIC_GALLERY_JSON_URL
ENV PUBLIC_GALLERY_JSON_URL=$PUBLIC_GALLERY_JSON_URL

ARG PUBLIC_GA_ID
ENV PUBLIC_GA_ID=$PUBLIC_GA_ID

WORKDIR /app

# Copy package files and install dependencies
COPY package*.json ./
RUN npm ci

# Copy source code and build
COPY . .
RUN npm run build

# Production stage
FROM socialengine/nginx-spa:latest

# Copy built application from build stage
COPY --from=build /app/dist /app

# Set proper permissions
RUN chmod -R 755 /app

# Expose port 80
EXPOSE 80