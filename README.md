# 🏢 Parking Garage Designer

A professional, web-based 2D parking garage design tool built with Next.js, React Three Fiber, and MongoDB. Design multi-floor parking structures with an intuitive drag-and-drop interface.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Next.js](https://img.shields.io/badge/Next.js-14.2-black)
![React](https://img.shields.io/badge/React-18-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Three.js](https://img.shields.io/badge/Three.js-Latest-green)

## ✨ Features

### Core Functionality
- 🎨 **Visual Design Tool** - Lucidchart-style interface with drag-and-drop
- 🏗️ **Multi-Floor Support** - Design garages with multiple levels
- 🚗 **Smart Objects** - 15+ object types with unique labels
- 📏 **Customizable Canvas** - Adjustable garage dimensions (50m-500m)
- 💾 **MongoDB Integration** - Save and load garage designs
- 🔄 **Real-time Updates** - Live preview as you design

### Object Types

**Parking Spots (4 types):**
- Standard Spot (2.5m × 5m)
- Compact Spot (2.2m × 4.5m)
- Handicap Spot (3.6m × 5m) 
- EV Charging (2.5m × 5m)

**Traffic Flow (4 types):**
- Entrance Lane (one-way in)
- Exit Lane (one-way out)
- Two-Way Lane (bidirectional)
- Internal Road (driving lanes)

**Infrastructure (7 types):**
- Entry/Exit/Payment Kiosks
- Security Cameras
- Speed Bumps
- Staircases
- Elevators

### Unique Features
- ✅ **Auto-generated Labels** - S-001, L-001, K-001 format
- ✅ **Rotation Controls** - Precise 90° quick-rotate + manual input
- ✅ **Individual Sizing** - Adjust width/length for each object
- ✅ **Copy & Paste** - Duplicate objects across floors
- ✅ **Boundary Constraints** - Objects stay within garage bounds
- ✅ **Floor Navigation** - Easy switching between levels
- ✅ **Garage Selector** - Dropdown to switch between saved garages
- ✅ **Name Editing** - Rename garages in real-time

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- MongoDB (local or cloud)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/parking-garage-designer.git
cd parking-garage-designer

# Install dependencies
npm install

# Set up environment variables
cp .env.local.example .env.local
# Edit .env.local with your MongoDB URI

# Seed the database with sample garages
npm run seed

# Start development server
npm run dev
```

Open [http://localhost:3011](http://localhost:3011) to start designing!

## 📋 Environment Variables

Create a `.env.local` file in the root directory:

```env
MONGODB_URI=mongodb://localhost:27017/parking-garage
# or for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/parking-garage
```

## 🗄️ Database Setup

The project includes a seed script that creates 3 sample multi-floor garages:

```bash
npm run seed
```

This creates:
1. **Downtown Plaza Parking** (3 floors, 28 spots)
2. **Airport Long-Term Parking** (1 floor, 8 spots)
3. **Shopping Mall Underground Parking** (2 floors, 9 spots)

See [DATABASE_SEED.md](DATABASE_SEED.md) for detailed seeding documentation.

## 🎯 Usage Guide

### Creating a New Garage
1. Click **"New Garage"** button
2. Edit garage name in the header
3. Add objects from the left palette
4. Drag to position, rotate, and resize
5. Click **"Save"** to persist to database

### Editing Objects
- **Select**: Click any object
- **Move**: Click and drag
- **Rotate**: Use rotation input or 90° button
- **Resize**: Adjust width/length in properties panel
- **Delete**: Select object and press Delete key
- **Copy/Paste**: Select → Copy → Paste (offset by 5m)

### Floor Management
- Use **+/−** buttons to navigate floors
- Click **"Add New Floor"** to expand vertically
- Objects are floor-specific

### Saving & Loading
- **Save**: Updates existing or creates new garage
- **Load**: Select from dropdown in header
- **Auto-save indicator**: Shows saved/unsaved status

## 📁 Project Structure

```
parking-garage-designer/
├── src/
│   ├── app/                    # Next.js app directory
│   │   ├── api/               # API routes
│   │   │   └── garages/       # Garage CRUD endpoints
│   │   ├── page.tsx           # Main page
│   │   └── layout.tsx         # Root layout
│   ├── components/            # React components
│   │   ├── garage/           # 3D mesh components
│   │   │   ├── ParkingSpotMesh.tsx
│   │   │   ├── LaneMesh.tsx
│   │   │   └── KioskMesh.tsx
│   │   ├── GarageViewer.tsx  # 3D canvas
│   │   ├── ObjectPalette.tsx # Object selection
│   │   └── PropertiesPanel.tsx
│   ├── lib/                   # Utilities
│   │   ├── mongodb.ts        # DB connection
│   │   └── models.ts         # Mongoose schemas
│   ├── store/                # State management
│   │   └── garageStore.ts    # Zustand store
│   └── types/                # TypeScript types
├── scripts/
│   └── seedDatabase.js       # DB seeding script
├── public/                   # Static assets
└── package.json
```

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **3D Rendering**: React Three Fiber + Three.js
- **State Management**: Zustand
- **Database**: MongoDB + Mongoose
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## 📜 Scripts

```bash
npm run dev          # Start development server (port 3011)
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run seed         # Seed database with sample data
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- 3D rendering powered by [React Three Fiber](https://docs.pmnd.rs/react-three-fiber)
- Icons from [Lucide](https://lucide.dev/)

## 📧 Support

For support, email support@yourcompany.com or open an issue on GitHub.

## 🗺️ Roadmap

See [ROADMAP.md](ROADMAP.md) for planned features and improvements.

---

Made with ❤️ by [Your Name](https://github.com/yourusername)

A modern web-based application for designing and visualizing multi-story parking garages in 3D. Built with Next.js, React Three Fiber, and MongoDB.

## Features

- **3D Visualization**: Interactive 3D rendering of parking garages with pan, zoom, and rotate controls
- **Multi-Story Support**: Design open or multi-story parking structures
- **Parking Spot Designer**: Create and customize individual parking spots with unique IDs
- **Lane Management**: Add entrance and exit lanes with customizable dimensions
- **Floor Management**: Add, remove, and navigate between multiple floors
- **Spot Types**: Support for standard, compact, handicap, and EV charging spots
- **Real-time Editing**: Live updates as you design your garage
- **MongoDB Persistence**: Save and load your garage designs

## Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **3D Graphics**: React Three Fiber, Three.js, Drei
- **State Management**: Zustand
- **Styling**: Tailwind CSS
- **Database**: MongoDB with Mongoose
- **Icons**: Lucide React

## Project Structure

```
parking-garage-3d/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API routes
│   │   │   └── garages/       # Garage CRUD endpoints
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Main page
│   │   └── globals.css        # Global styles
│   ├── components/            # React components
│   │   ├── garage/            # 3D components
│   │   │   ├── ParkingSpotMesh.tsx
│   │   │   ├── LaneMesh.tsx
│   │   │   └── FloorPlane.tsx
│   │   ├── GarageViewer.tsx   # Main 3D viewer
│   │   ├── Toolbar.tsx        # Tool selection
│   │   └── PropertiesPanel.tsx # Object properties
│   ├── lib/                   # Utilities
│   │   ├── mongodb.ts         # DB connection
│   │   └── models.ts          # Mongoose models
│   ├── store/                 # State management
│   │   └── garageStore.ts     # Zustand store
│   └── types/                 # TypeScript types
│       └── index.ts           # Type definitions
├── package.json
├── tsconfig.json
├── tailwind.config.js
└── next.config.js
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone or create the project directory**

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory:

```env
MONGODB_URI=mongodb://localhost:27017/parking-garage
```

For MongoDB Atlas, use:
```env
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/parking-garage
```

4. **Start MongoDB** (if using local instance)
```bash
mongod
```

5. **Run the development server**
```bash
npm run dev
```

6. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000)

## Usage Guide

### Creating Your First Garage

1. **View Mode** (default)
   - Navigate the 3D view by clicking and dragging
   - Click on spots or lanes to select them
   - Use mouse wheel to zoom in/out

2. **Adding Parking Spots**
   - Click the square icon in the toolbar
   - Configure spot properties in the right panel:
     - Type (standard, compact, handicap, EV charging)
     - Dimensions (width and length)
     - Rotation angle
   - Click "Add Spot" to place it at the origin
   - Drag spots in the 3D view to position them (future feature)

3. **Adding Lanes**
   - Click the arrow icon in the toolbar
   - Configure lane properties:
     - Type (entrance or exit)
     - Width and length
     - Direction angle
   - Click "Add Lane" to place it

4. **Managing Floors**
   - Use the floor controls (+ / -) in the toolbar
   - Click the layers icon with + to add a new floor
   - Navigate between floors using up/down buttons

5. **Editing Objects**
   - Click any spot or lane in view mode to select it
   - Modify properties in the right panel
   - Delete by switching to delete mode and clicking objects

### Saving Your Design

Click the "Save" button in the header to persist your garage to MongoDB (requires API integration).

## Key Features Explained

### Parking Spot Types

- **Standard**: Regular parking spot (2.5m x 5m default)
- **Compact**: Smaller spot for compact cars
- **Handicap**: Accessible spot with ♿ marking
- **EV Charging**: Electric vehicle charging spot with ⚡ marking

### Spot Status Colors

- 🟢 **Green**: Available
- 🔴 **Red**: Occupied
- 🟠 **Orange**: Reserved/Selected

### Lane Types

- 🔵 **Blue**: Entrance lanes
- 🩷 **Pink**: Exit lanes

## API Endpoints

### Garages

- `GET /api/garages` - List all garages
- `POST /api/garages` - Create new garage
- `GET /api/garages/[id]` - Get specific garage
- `PUT /api/garages/[id]` - Update garage
- `DELETE /api/garages/[id]` - Delete garage

## Data Model

### ParkingSpot
```typescript
{
  id: string;
  position: { x, y, z };
  rotation: number;
  dimensions: { width, length };
  type: 'standard' | 'handicap' | 'ev-charging' | 'compact';
  status: 'available' | 'occupied' | 'reserved';
  floorLevel: number;
}
```

### Lane
```typescript
{
  id: string;
  type: 'entrance' | 'exit';
  position: { x, y, z };
  width: number;
  length: number;
  direction: number;
  floorLevel: number;
}
```

### ParkingGarage
```typescript
{
  name: string;
  type: 'open' | 'multi-story';
  floors: Floor[];
  dimensions: { width, length, totalHeight };
}
```

## Future Enhancements

- [ ] Drag-and-drop spot placement
- [ ] Import/export garage designs
- [ ] Collision detection
- [ ] Auto-layout generation
- [ ] Real-time occupancy tracking
- [ ] Analytics dashboard
- [ ] Mobile responsive 3D controls
- [ ] Undo/redo functionality
- [ ] Copy/paste spots and lanes
- [ ] Templates for common layouts

## Development

### Building for Production

```bash
npm run build
npm start
```

### Linting

```bash
npm run lint
```

## Troubleshooting

### Three.js Not Loading
- Ensure you're using a modern browser (Chrome, Firefox, Safari, Edge)
- Check console for WebGL support

### MongoDB Connection Issues
- Verify `MONGODB_URI` in `.env.local`
- Check MongoDB is running (local) or accessible (Atlas)
- Review connection string format

### Components Not Rendering
- Clear `.next` cache: `rm -rf .next`
- Reinstall dependencies: `rm -rf node_modules && npm install`

## License

MIT

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
