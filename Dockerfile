# 1) Build stage
FROM node:20-alpine AS build
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# 2) Runtime stage
FROM node:20-alpine AS runtime
WORKDIR /app

COPY package*.json ./
RUN npm ci --production

COPY --from=build /app/.next ./.next
COPY --from=build /app/public ./public
COPY --from=build /app/next.config.js ./
COPY --from=build /app/node_modules ./node_modules

ENV PORT=8080
EXPOSE 8080

CMD ["npm", "start"]