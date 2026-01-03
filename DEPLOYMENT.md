# Deployment Guide

This guide covers deploying the Parking Garage Designer to various platforms.

## Table of Contents
- [Vercel Deployment](#vercel-deployment)
- [Docker Deployment](#docker-deployment)
- [Traditional Server](#traditional-server)
- [Environment Variables](#environment-variables)

## Vercel Deployment

### Prerequisites
- Vercel account
- MongoDB Atlas database (or accessible MongoDB instance)

### Steps

1. **Push to GitHub**
   ```bash
   git push origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   
3. **Configure Environment Variables**
   Add these in Vercel dashboard:
   ```
   MONGODB_URI=your_mongodb_atlas_connection_string
   NODE_ENV=production
   ```

4. **Deploy**
   - Vercel will automatically build and deploy
   - Your app will be live at `your-app.vercel.app`

### MongoDB Atlas Setup

1. Create a free cluster at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. Create a database user
3. Whitelist Vercel's IP addresses (or use 0.0.0.0/0 for all IPs)
4. Get your connection string
5. Replace `<password>` and `<dbname>` in the connection string

## Docker Deployment

### Dockerfile
```dockerfile
FROM node:20-alpine AS base

# Install dependencies
FROM base AS deps
WORKDIR /app
COPY package*.json ./
RUN npm ci

# Build application
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN npm run build

# Production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV production

RUN addgroup --system --gid 1001 nodejs
RUN adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3011

ENV PORT 3011

CMD ["node", "server.js"]
```

### docker-compose.yml
```yaml
version: '3.8'

services:
  app:
    build: .
    ports:
      - "3011:3011"
    environment:
      - MONGODB_URI=mongodb://mongo:27017/parking-garage
      - NODE_ENV=production
    depends_on:
      - mongo
    restart: unless-stopped

  mongo:
    image: mongo:7
    ports:
      - "27017:27017"
    volumes:
      - mongo-data:/data/db
    restart: unless-stopped

volumes:
  mongo-data:
```

### Deploy with Docker

```bash
# Build and run
docker-compose up -d

# Seed database
docker-compose exec app npm run seed

# View logs
docker-compose logs -f app

# Stop
docker-compose down
```

## Traditional Server (VPS/EC2)

### Prerequisites
- Ubuntu 22.04+ server
- Node.js 18+
- MongoDB installed or remote connection
- Nginx (optional, for reverse proxy)

### Setup

1. **Install Node.js**
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt-get install -y nodejs
   ```

2. **Install MongoDB** (if hosting locally)
   ```bash
   wget -qO - https://www.mongodb.org/static/pgp/server-7.0.asc | sudo apt-key add -
   echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu jammy/mongodb-org/7.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-7.0.list
   sudo apt-get update
   sudo apt-get install -y mongodb-org
   sudo systemctl start mongod
   sudo systemctl enable mongod
   ```

3. **Clone and Build**
   ```bash
   git clone https://github.com/yourusername/parking-garage-designer.git
   cd parking-garage-designer
   npm install
   npm run build
   ```

4. **Set up Environment**
   ```bash
   cp .env.local.example .env.local
   nano .env.local  # Edit with your settings
   ```

5. **Seed Database**
   ```bash
   npm run seed
   ```

6. **Run with PM2**
   ```bash
   sudo npm install -g pm2
   pm2 start npm --name "parking-garage" -- start
   pm2 save
   pm2 startup
   ```

### Nginx Configuration

Create `/etc/nginx/sites-available/parking-garage`:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3011;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
}
```

Enable and restart:
```bash
sudo ln -s /etc/nginx/sites-available/parking-garage /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### SSL with Let's Encrypt

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com
```

## Environment Variables

### Required
```env
MONGODB_URI=mongodb://localhost:27017/parking-garage
```

### Optional
```env
NODE_ENV=production
PORT=3011
NEXT_PUBLIC_APP_URL=https://your-domain.com
```

## Health Checks

### Endpoint
```
GET /api/health
```

Returns:
```json
{
  "status": "ok",
  "mongodb": "connected",
  "timestamp": "2025-01-01T00:00:00.000Z"
}
```

## Monitoring

### Log Files
```bash
# PM2 logs
pm2 logs parking-garage

# Docker logs
docker-compose logs -f app

# Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

### Performance Monitoring
- Use Vercel Analytics (if deployed on Vercel)
- Set up New Relic or DataDog
- Configure MongoDB Atlas monitoring

## Backup Strategy

### MongoDB Backup
```bash
# Create backup
mongodump --uri="mongodb://localhost:27017/parking-garage" --out=/backup/$(date +%Y%m%d)

# Restore backup
mongorestore --uri="mongodb://localhost:27017/parking-garage" /backup/20250101
```

### Automated Backups
Create a cron job:
```bash
crontab -e

# Add this line for daily backups at 2 AM
0 2 * * * /path/to/backup-script.sh
```

## Troubleshooting

### Build Fails
```bash
# Clear cache and rebuild
rm -rf .next node_modules
npm install
npm run build
```

### MongoDB Connection Issues
```bash
# Check MongoDB status
sudo systemctl status mongod

# Check connection string
echo $MONGODB_URI

# Test connection
mongosh $MONGODB_URI
```

### Port Already in Use
```bash
# Find process on port 3011
lsof -i :3011

# Kill process
kill -9 <PID>
```

## Security Best Practices

1. **Environment Variables**
   - Never commit .env files
   - Use strong MongoDB passwords
   - Rotate credentials regularly

2. **MongoDB**
   - Enable authentication
   - Use IP whitelisting
   - Keep MongoDB updated

3. **Server**
   - Keep OS updated
   - Configure firewall (UFW)
   - Use fail2ban for brute force protection

4. **Application**
   - Keep dependencies updated
   - Use HTTPS only
   - Implement rate limiting

## Scaling

### Horizontal Scaling
- Use load balancer (Nginx, AWS ALB)
- Deploy multiple instances with PM2 cluster mode
- Use MongoDB replica set

### Vertical Scaling
- Increase server resources (CPU, RAM)
- Optimize MongoDB indexes
- Enable MongoDB caching

---

For more help, see [README.md](README.md) or open an issue.
