FROM node:24-alpine
ENV NODE_ENV=production PORT=8080
WORKDIR /app
COPY --chown=node:node public public
COPY --chown=node:node src src
COPY --chown=node:node package.json .
USER node
EXPOSE 8080
CMD ["node","src/server.js"]
