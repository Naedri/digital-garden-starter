# ---------- Build stage ----------
FROM node:20-alpine AS build

# Set working directory
WORKDIR /app

# Git is required for VitePress (lastUpdated)
RUN apk add --no-cache git

# Install pnpm for better performance
RUN corepack enable

# Copy package files
COPY package.json pnpm-lock.yaml pnpm-workspace.yaml ./

# Install dependencies without configuring Git hooks in the image
RUN SKIP_INSTALL_SIMPLE_GIT_HOOKS=1 pnpm install --frozen-lockfile

# Copy all source files
COPY . .

# Build the VitePress site
# Output will be in docs/.vitepress/dist
RUN pnpm run build

# ---------- Runtime stage ----------
FROM nginx:alpine

# Remove default nginx site
RUN rm -rf /usr/share/nginx/html/*

# Copy built files from build
COPY --from=build /app/docs/.vitepress/dist /usr/share/nginx/html

# Copy custom nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80
EXPOSE 80

# Start Nginx
CMD ["nginx", "-g", "daemon off;"]
