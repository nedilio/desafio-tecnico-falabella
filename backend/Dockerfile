FROM node:22-alpine AS deps

WORKDIR /app

COPY package*.json ./
RUN npm ci

FROM node:22-alpine AS build

WORKDIR /app

COPY --from=deps /app/node_modules ./node_modules
COPY . .

RUN npm run build

FROM node:22-alpine AS runner

WORKDIR /app

ENV NODE_ENV=production

COPY package*.json ./
COPY --from=deps /app/node_modules ./node_modules
COPY --from=build /app/dist ./dist
COPY --from=build /app/src ./src
COPY --from=build /app/tsconfig.json ./tsconfig.json

EXPOSE 3000

CMD ["sh", "-c", "until node -e \"const net = require('node:net'); const socket = net.createConnection({ host: process.env.DB_HOST, port: Number(process.env.DB_PORT) }); socket.on('connect', () => { socket.end(); process.exit(0); }); socket.on('error', () => process.exit(1));\"; do echo 'Waiting for database...'; sleep 2; done && npm run migration:run && npm run start:prod"]
