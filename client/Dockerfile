FROM node:24-bookworm-slim as builder
WORKDIR '/app'
COPY ./package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:stable-alpine
EXPOSE 3000
COPY ./nginx/default.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/build /usr/share/nginx/html
