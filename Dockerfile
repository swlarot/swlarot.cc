# swlarot.cc (CapRover, app `swlarot`; 29/09/2026). La receta de apps/site y apps/developers: contexto = raíz del monorepo,
# bun instala el workspace desde bun.lock, Node compila, la imagen final corre la salida `standalone` de Next en el 3300.
FROM node:22-bookworm-slim AS build
WORKDIR /repo
RUN npm install -g bun@1
COPY package.json bun.lock ./
COPY apps/site/package.json apps/site/
COPY apps/developers/package.json apps/developers/
COPY apps/swlarot/package.json apps/swlarot/
COPY packages/ui/package.json packages/ui/
COPY packages/contenido/package.json packages/contenido/
RUN bun install --frozen-lockfile
COPY . .
ENV NEXT_OUTPUT=standalone NEXT_TELEMETRY_DISABLED=1
RUN cd apps/swlarot && npm run build

FROM node:22-bookworm-slim
WORKDIR /app
ENV NODE_ENV=production PORT=3300 HOSTNAME=0.0.0.0 NEXT_TELEMETRY_DISABLED=1
COPY --from=build /repo/apps/swlarot/.next/standalone ./
COPY --from=build /repo/apps/swlarot/.next/static ./apps/swlarot/.next/static
COPY --from=build /repo/apps/swlarot/public ./apps/swlarot/public
EXPOSE 3300
CMD ["node", "apps/swlarot/server.js"]
