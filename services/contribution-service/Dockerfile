FROM node:22-alpine
WORKDIR /app
COPY services/contribution-service/package*.json ./
RUN npm install --omit=dev
COPY services/contribution-service/src ./src
COPY shared /shared
ENV NODE_PATH=/shared:/app/node_modules
EXPOSE 5105
CMD ["npm","start"]
