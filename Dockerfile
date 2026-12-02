# Base image for building the app
FROM node:20-alpine AS builder

# Set working directory inside the container
WORKDIR /app

# Install dependencies
COPY package.json package-lock.json ./
RUN npm ci

# Copy the rest of the app's source code
COPY . .

# Clerk publishable key (public) must be present at build time so Next.js can
# inline NEXT_PUBLIC_* into the client bundle; the ClerkProvider needs it to
# initialize and publish allowedRedirectOrigins for the satellite handshake.
ARG NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY
ENV NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=$NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY

# Build the Next.js app
RUN npm run build

# Base image for running the app
FROM node:20-alpine AS runner

# Set working directory inside the container
WORKDIR /app

# Install production dependencies only
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public
COPY --from=builder /app/package.json ./package.json

# Expose the Next.js default port
EXPOSE 3000

# Start the Next.js app
CMD ["npm", "start"]