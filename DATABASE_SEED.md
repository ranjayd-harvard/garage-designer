# Database Seeding Guide

This guide explains how to populate your MongoDB database with sample parking garage data.

## Prerequisites

1. MongoDB installed and running locally (or connection to remote MongoDB)
2. Environment variable `MONGODB_URI` set in `.env.local`

## Quick Start

### 1. Ensure MongoDB is Running

```bash
# Check if MongoDB is running (macOS/Linux)
brew services list | grep mongodb

# Or start MongoDB
brew services start mongodb-community
```

### 2. Run the Seed Script

```bash
npm run seed
```

This will:
- Connect to your MongoDB database
- Clear any existing garages
- Create 3 sample multi-floor parking garages with realistic data

## Sample Garages Created

### 1. Downtown Plaza Parking
- **3 floors** with 28 parking spots
- Mix of standard, handicap, EV charging, and compact spots
- Entrance/exit lanes and bidirectional traffic flow
- Entry/exit kiosks, stairs, and elevators
- Security cameras

### 2. Airport Long-Term Parking
- **1 large floor** with extensive parking
- Designed for long-term vehicle storage
- Multiple entrances and exits
- Payment kiosks and multiple elevators

### 3. Shopping Mall Underground Parking
- **2 floors** underground
- Wide bidirectional lanes for heavy traffic
- EV charging stations
- Multiple stairs and elevators for mall access
- Handicap accessible spots near entrances

## Label Format

All objects are assigned unique labels:
- **S-001, S-002, S-003...** - Parking Spots
- **L-001, L-002, L-003...** - Lanes
- **K-001, K-002, K-003...** - Kiosks
- **ST-001, ST-002, ST-003...** - Staircases
- **EL-001, EL-002, EL-003...** - Elevators
- **C-001, C-002, C-003...** - Cameras

## Verify Data

After seeding, you can:

1. **Open the app**: `npm run dev`
2. **Select a garage** from the dropdown in the header
3. **Explore the floors** using floor navigation
4. **See all objects** with their unique labels

## Customizing Sample Data

Edit `scripts/seedDatabase.js` to:
- Add more garages
- Modify dimensions
- Add more spots/lanes/infrastructure
- Change object positions and configurations

## Troubleshooting

### Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution**: Start MongoDB with `brew services start mongodb-community`

### Authentication Error
**Solution**: Update `MONGODB_URI` in `.env.local` with correct credentials

### Database Not Found
**Solution**: MongoDB will create the database automatically on first connection

## Reset Database

To clear all data and re-seed:

```bash
npm run seed
```

The script automatically clears existing garages before inserting new ones.
