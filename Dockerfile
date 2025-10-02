# STAGE 0 -> Builder
FROM node:22.18.0-alpine3.22 AS installer

WORKDIR /app

COPY package*.json ./

RUN npm install
# STAGE 1 -> Nuxt build
FROM node:22.18.0-alpine3.22 AS builder

WORKDIR /app

ARG SITE_NAME
ARG SITE_URL

ENV NUXT_TELEMETRY_DISABLED=1
ENV NUXT_SITE_URL=${SITE_URL}
ENV NUXT_SITE_NAME=${SITE_NAME}

RUN echo Site Name:${NUXT_SITE_NAME}
RUN echo Site URL:${NUXT_SITE_URL}

COPY --from=installer /app/node_modules ./node_modules

COPY . .

ENV IS_BUILDING=building

RUN npx nuxi build

# STAGE 2 -> Nuxt entrypoint
FROM node:22.18.0-alpine3.22

WORKDIR /app

COPY --from=builder /app/.output ./.output

ENV HOST=0.0.0.0
ENV PORT=3000

EXPOSE 3000

ENTRYPOINT [ "node", ".output/server/index.mjs" ]
