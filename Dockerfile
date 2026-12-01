FROM node:24-alpine
ENV NODE_ENV=production PORT=8080
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev --no-audit --no-fund
COPY --chown=node:node public public
COPY --chown=node:node src src
USER node
EXPOSE 8080
CMD ["node","src/server.js"]
