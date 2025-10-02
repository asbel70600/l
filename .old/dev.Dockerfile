FROM node:20 AS fastify_plus_prisma

RUN apt-get update && apt-get install -y jq && rm -rf /var/lib/apt/lists/*

WORKDIR /app
RUN mkdir src
COPY ./template.ts.docker ./src/index.ts

RUN npm init -y
RUN jq '.scripts += {"build": "tsc -p tsconfig.json", "start": "node index.js"}' package.json > package.json.tmp && \
    jq '. += {"type": "module"}' package.json.tmp > package.json && \
    rm package.json.tmp


RUN npm install fastify
RUN npm install -D typescript @types/node
RUN npx tsc --init
RUN npm install prisma --save-dev
RUN npm install @prisma/client
RUN npx prisma init

FROM fastify_plus_prisma

WORKDIR /app

RUN npm run build

COPY . .
EXPOSE 8080
RUN npm run build

CMD ["npm", "run", "start"]
