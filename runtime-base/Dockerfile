# runtime-base/Dockerfile
FROM node:18-alpine

# Multi-language support
RUN apk add --no-cache python3 py3-pip openjdk11

WORKDIR /app
COPY package.json .
RUN npm install

COPY src/ ./src/
CMD ["node", "src/agent-loader.ts"]