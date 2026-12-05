FROM node:22-alpine

WORKDIR /transaction

RUN apk add --no-cache python3 make g++

COPY package*.json ./
RUN npm install --legacy-peer-deps

COPY . .
RUN npm run build

CMD ["npm", "run", "start:prod"]
