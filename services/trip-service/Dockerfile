FROM node:22-alpine
WORKDIR /app
COPY services/trip-service/package*.json ./
RUN npm install --omit=dev
COPY services/trip-service/src ./src
COPY shared /shared
ENV NODE_PATH=/shared:/app/node_modules
EXPOSE 5102
CMD ["npm","start"]
