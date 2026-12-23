# syntax=docker/dockerfile:1

# ---- build stage: compile the Astro site ----
FROM node:22-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
# changes every CI run, so the build below is never served from the layer cache
# (the homepage photo and build-time data would otherwise stay frozen). npm ci above stays cached.
ARG CACHE_BUST=dev
RUN echo "build $CACHE_BUST" && npm run build

# ---- runtime stage: just nginx serving static files ----
FROM nginx:alpine AS runtime

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80
