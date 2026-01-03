# Quick Setup Guide

## Step 1: Install Dependencies

```bash
cd parking-garage-3d
npm install
```

This will install all required packages:
- Next.js 14 with App Router
- React 18
- Three.js & React Three Fiber for 3D rendering
- Zustand for state management
- MongoDB & Mongoose for database
- Tailwind CSS for styling
- TypeScript for type safety

## Step 2: Configure MongoDB

### Option A: Local MongoDB

1. Install MongoDB Community Server
2. Start MongoDB: `mongod`
3. Database will be created automatically

### Option B: MongoDB Atlas (Cloud)

1. Create free account at https://www.mongodb.com/cloud/atlas
2. Create a cluster
3. Get connection string
4. Replace in `.env.local`

## Step 3: Configure Environment

The `.env.local` file is already created with:
```
MONGODB_URI=mongodb://localhost:27017/parking-garage
```

For MongoDB Atlas, update to:
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/parking-garage
```

## Step 4: Run Development Server

```bash
npm run dev
```

Open http://localhost:3000

## Step 5: Start Designing!

1. You'll see a default empty garage
2. Use toolbar on the left to switch modes
3. Add parking spots and lanes
4. Navigate between floors
5. Save your design (when API is connected)

## Verification Checklist

- [ ] Dependencies installed (`node_modules` exists)
- [ ] MongoDB running (check with `mongosh` command)
- [ ] `.env.local` configured with correct MongoDB URI
- [ ] Dev server running without errors
- [ ] 3D view loads in browser
- [ ] Can add parking spots
- [ ] Can navigate floors

## Common Issues

**Issue**: "Cannot connect to MongoDB"
- Check MongoDB is running
- Verify connection string format
- Check network/firewall settings

**Issue**: "Module not found" errors
- Run `npm install` again
- Delete `node_modules` and `.next`, then reinstall

**Issue**: 3D view is black/empty
- Check browser console for errors
- Ensure WebGL is enabled in browser
- Try different browser (Chrome recommended)

## Next Steps

After successful setup:
1. Read the main README.md for full feature documentation
2. Explore the codebase structure
3. Try creating a multi-story garage
4. Experiment with different spot types
5. Review the API endpoints for database integration
