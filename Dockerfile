FROM node:24-alpine
WORKDIR /app
COPY package.json demo.js ./
COPY src/ ./src/
COPY test/ ./test/
USER node
CMD ["npm", "start"]
