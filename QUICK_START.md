# Quick Start Guide

Get up and running in 5 minutes! ⚡

## Prerequisites

- ✅ Node.js 18 or higher
- ✅ MongoDB (local or cloud)
- ✅ Git

## Installation

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/parking-garage-designer.git
cd parking-garage-designer

# 2. Install dependencies
npm install

# 3. Set up environment variables
cp .env.local.example .env.local

# 4. Edit .env.local with your MongoDB URI
# For local MongoDB: mongodb://localhost:27017/parking-garage
# For MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/parking-garage

# 5. Seed database with sample data (optional but recommended)
npm run seed

# 6. Start the development server
npm run dev
```

Open [http://localhost:3011](http://localhost:3011) 🎉

## First Steps

1. **Select a garage** from the dropdown (if you ran seed)
2. **Or create new** by clicking "New Garage"
3. **Add objects** by clicking items in the left palette
4. **Drag to position** objects on the canvas
5. **Save your work** by clicking the Save button

## Keyboard Shortcuts

- `Scroll` - Zoom in/out
- `Right-click + Drag` - Pan around
- `Left-click + Drag` - Move objects

## Sample Data

If you ran `npm run seed`, you'll have 3 sample garages:
- Downtown Plaza Parking (3 floors, 28 spots)
- Airport Long-Term Parking (1 floor, 8 spots)
- Shopping Mall Underground (2 floors, 9 spots)

## Troubleshooting

**MongoDB connection error?**
```bash
# Check if MongoDB is running
brew services list | grep mongodb  # macOS
sudo systemctl status mongod        # Linux

# Start MongoDB
brew services start mongodb-community  # macOS
sudo systemctl start mongod            # Linux
```

**Port 3011 already in use?**
```bash
# Kill the process
lsof -i :3011
kill -9 <PID>
```

**Build errors?**
```bash
# Clear cache and reinstall
rm -rf node_modules .next
npm install
```

## What's Next?

- 📖 Read the full [README.md](README.md)
- 🚀 Check [DEPLOYMENT.md](DEPLOYMENT.md) for production setup
- 🤝 See [CONTRIBUTING.md](CONTRIBUTING.md) to contribute
- 📋 View [CHANGELOG.md](CHANGELOG.md) for version history

## Need Help?

- 💬 [Open an issue](https://github.com/yourusername/parking-garage-designer/issues)
- 📚 [Read the docs](./README.md)
- 🐛 [Report a bug](https://github.com/yourusername/parking-garage-designer/issues/new?template=bug_report.md)

---

Happy designing! 🚗🏗️
