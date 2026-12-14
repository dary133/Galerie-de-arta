FROM node:22-alpine

WORKDIR /app

ENV NODE_ENV=production

COPY package*.json ./

RUN npm ci --omit=dev

COPY src ./src

RUN mkdir -p /app/uploads && chown node:node /app/uploads

USER node

EXPOSE 3001

CMD ["node", "src/server.js"]