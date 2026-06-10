FROM node:20-alpine AS builder

WORKDIR /app

COPY client/package*.json ./client/
COPY server/package*.json ./server/

RUN npm ci --prefix client && npm ci --prefix server

COPY client ./client
COPY server ./server

ENV VITE_API_URL=/api
RUN npm run build --prefix client

WORKDIR /app

COPY server/package*.json ./
RUN npm ci --omit=dev

COPY server/src ./src
COPY --from=builder /app/client/dist ./client/dist

ENV NODE_ENV=production
EXPOSE 5000

CMD ["node", "src/index.js"]
