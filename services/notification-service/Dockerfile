FROM node:22-alpine
WORKDIR /app
COPY services/notification-service/package*.json ./
RUN npm install --omit=dev
COPY services/notification-service/src ./src
COPY shared /shared
ENV NODE_PATH=/shared:/app/node_modules
EXPOSE 5106
CMD ["npm","start"]
