FROM node:22-alpine
WORKDIR /app
COPY services/planning-service/package*.json ./
RUN npm install --omit=dev
COPY services/planning-service/src ./src
COPY shared /shared
ENV NODE_PATH=/shared:/app/node_modules
EXPOSE 5103
CMD ["npm","start"]
