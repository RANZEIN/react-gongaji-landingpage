FROM node:20-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
RUN npm run build

FROM nginx:1.27-alpine
ENV PORT=8080
# Default = nilai production; staging menimpanya lewat --set-env-vars di Cloud Run.
ENV ARTICLE_API_HOST=gongaji-service-article-m3gra3glsq-et.a.run.app
ENV X_ROBOTS_TAG=all
ENV NGINX_ENVSUBST_FILTER="^(PORT|ARTICLE_API_HOST|X_ROBOTS_TAG)$"

COPY nginx.default.conf.template /etc/nginx/templates/default.conf.template
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 8080
CMD ["nginx", "-g", "daemon off;"]

