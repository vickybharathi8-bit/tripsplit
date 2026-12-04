
FROM node:22-alpine

WORKDIR /app

COPY gateway/package*.json ./

RUN npm install --omit=dev

COPY gateway/src ./src

EXPOSE 5100

CMD ["npm", "start"]
