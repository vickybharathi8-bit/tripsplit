FROM node:22-alpine
WORKDIR /app
COPY services/poll-service/package*.json ./
RUN npm install --omit=dev
COPY services/poll-service/src ./src
COPY shared /shared
ENV NODE_PATH=/shared:/app/node_modules
EXPOSE 5107
CMD ["npm","start"]
