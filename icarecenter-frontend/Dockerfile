# Stage 1: Build the application
FROM node:22.23.4-alpine3.23 AS builder

WORKDIR /app

# Copy package manifest first to leverage layer cache
COPY package.json package-lock.json ./

# Install all dependencies
RUN npm ci

# Copy the rest of the application code
COPY . .

# Build args
ARG NEXT_PUBLIC_SUPABASE_URL
ARG NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
ENV NEXT_PUBLIC_SUPABASE_URL=$NEXT_PUBLIC_SUPABASE_URL
ENV NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=$NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY

# Build the Next.js application
RUN npm run build

# Stage 2: Run the application
FROM node:22.23.4-alpine3.23 AS runner

WORKDIR /app

# Set environment to production
ENV NODE_ENV=production

# Copy package files and install only production dependencies
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Copy built assets from builder stage
COPY --from=builder /app/.next ./.next
COPY --from=builder /app/public ./public

# Run as non-root user for security
USER node

# Expose the port the app runs on
EXPOSE 8081

# Run node directly so signals are forwarded correctly (node is PID 1)
CMD ["npm", "run", "start"]
