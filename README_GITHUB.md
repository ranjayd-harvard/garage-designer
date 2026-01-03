# 🚗 Parking Garage Designer

A professional web-based parking garage design tool built with Next.js 14, React Three Fiber, and MongoDB. Design multi-floor parking structures with an intuitive drag-and-drop interface inspired by Lucidchart.

![Parking Garage Designer](https://img.shields.io/badge/Next.js-14-black?style=flat-square&logo=next.js)
![React](https://img.shields.io/badge/React-18-blue?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?style=flat-square&logo=typescript)
![MongoDB](https://img.shields.io/badge/MongoDB-Latest-green?style=flat-square&logo=mongodb)

## ✨ Features

### Design Tools
- 🎨 **Clean 2D Top-Down View** - Blueprint-style orthographic projection
- 🖱️ **Drag & Drop Interface** - Intuitive object placement and positioning
- 📐 **Smart Grid System** - 1m precision grid with snap-to-grid
- 🔄 **Rotation Controls** - Rotate objects in 15° increments or enter custom angles
- 📏 **Individual Sizing** - Resize each object independently
- 📋 **Copy & Paste** - Duplicate objects quickly
- 🎯 **Boundary Constraints** - Objects stay within floor bounds

### Object Library
**Parking Spots (4 types):**
- Standard Spot (2.5m × 5m)
- Compact Spot (2.2m × 4.5m)
- Handicap Spot (3.6m × 5m)
- EV Charging Spot (2.5m × 5m)

**Traffic Flow (4 types):**
- Entrance Lane (one-way in)
- Exit Lane (one-way out)
- Two-Way Lane (bidirectional)
- Internal Road

**Infrastructure (7 types):**
- Entry Kiosk
- Exit Kiosk
- Payment Station
- Security Camera
- Speed Bump
- Staircase
- Elevator

### Multi-Floor Support
- 🏢 **Unlimited Floors** - Add as many floors as needed
- 🔼🔽 **Floor Navigation** - Easy switching between levels
- 📊 **Floor Statistics** - Real-time counts per floor

### Data Management
- 💾 **MongoDB Persistence** - Save and load garage designs
- 🏷️ **Auto-Generated Labels** - S-001, L-001, K-001, etc.
- 📝 **Custom Naming** - Rename garages on the fly
- 🔄 **Garage Switching** - Quick dropdown to change projects
- ✅ **Save Status** - Visual indicator for unsaved changes

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- MongoDB (local or remote)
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
# Edit .env.local with your MongoDB connection string

# Seed the database with sample data
npm run seed

# Start the development server
npm run dev
```

Open [http://localhost:3011](http://localhost:3011) in your browser.

## 📖 Usage

### Creating a New Garage
1. Click **"New Garage"** button
2. Enter a name in the header input field
3. Adjust canvas size in Properties panel
4. Add floors using **"Add New Floor"** button

### Adding Objects
1. Select object from **left palette**
2. Object appears at canvas center
3. **Drag** to position
4. **Rotate** using Properties panel
5. **Resize** using width/length inputs

### Navigation
- **Scroll** - Zoom in/out (3x to 50x)
- **Right-click + Drag** - Pan around canvas
- **Left-click + Drag** - Move selected object

### Saving Your Work
1. Design your garage
2. Click **"Save"** button
3. Garage is saved to MongoDB
4. Select from dropdown to load later

## 🗂️ Project Structure

```
parking-garage-designer/
├── src/
│   ├── app/                    # Next.js 14 App Router
│   │   ├── api/               # API routes
│   │   │   └── garages/       # CRUD endpoints
│   │   ├── page.tsx           # Main application page
│   │   └── layout.tsx         # Root layout
│   ├── components/            # React components
│   │   ├── garage/            # 3D mesh components
│   │   │   ├── ParkingSpotMesh.tsx
│   │   │   ├── LaneMesh.tsx
│   │   │   └── KioskMesh.tsx
│   │   ├── GarageViewer.tsx   # 3D canvas
│   │   ├── ObjectPalette.tsx  # Left sidebar
│   │   └── PropertiesPanel.tsx # Right sidebar
│   ├── store/                 # Zustand state management
│   │   └── garageStore.ts
│   ├── lib/                   # Database & utilities
│   │   ├── mongodb.ts
│   │   └── models.ts
│   └── types/                 # TypeScript definitions
│       └── index.ts
├── scripts/
│   └── seedDatabase.js        # Sample data seeder
├── public/                    # Static assets
└── package.json
```

## 🛠️ Tech Stack

- **Frontend:** Next.js 14, React 18, TypeScript
- **3D Graphics:** React Three Fiber, Three.js, @react-three/drei
- **State Management:** Zustand
- **Database:** MongoDB, Mongoose
- **Styling:** Tailwind CSS
- **Icons:** Lucide React

## 📊 Database Schema

### Garage Model
```typescript
{
  name: string;
  type: 'multi-story' | 'open';
  dimensions: { width, length, totalHeight };
  floors: [
    {
      level: number;
      height: number;
      spots: ParkingSpot[];
      lanes: Lane[];
      kiosks: Kiosk[];
    }
  ];
}
```

### Label Format
- **S-001** - Parking Spots
- **L-001** - Traffic Lanes
- **K-001** - Kiosks
- **ST-001** - Staircases
- **EL-001** - Elevators
- **C-001** - Cameras

## 🎯 API Endpoints

```
GET    /api/garages          # List all garages
POST   /api/garages          # Create new garage
GET    /api/garages/:id      # Get garage by ID
PUT    /api/garages/:id      # Update garage
DELETE /api/garages/:id      # Delete garage
```

## 🌱 Seeding Sample Data

The project includes 3 pre-configured sample garages:

```bash
npm run seed
```

This creates:
1. **Downtown Plaza Parking** (3 floors, 28 spots)
2. **Airport Long-Term Parking** (1 floor, 8 spots)
3. **Shopping Mall Underground** (2 floors, 9 spots)

## 🔧 Configuration

### Environment Variables
```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/parking-garage

# App Configuration
PORT=3011
NODE_ENV=development
```

### Canvas Size
Default: 100m × 100m
Range: 50m - 500m
Adjustable in Properties Panel

## 📝 Scripts

```bash
npm run dev          # Start development server (port 3011)
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npm run seed         # Seed database with sample data
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Three.js community for excellent 3D rendering library
- React Three Fiber for React integration
- Lucidchart for design inspiration
- MongoDB for flexible data storage

## 📧 Contact

Project Link: [https://github.com/yourusername/parking-garage-designer](https://github.com/yourusername/parking-garage-designer)

## 🗺️ Roadmap

- [ ] Polygon floor shapes support
- [ ] Export to PDF/CAD formats
- [ ] Capacity analysis and reporting
- [ ] Traffic flow simulation
- [ ] Multi-user collaboration
- [ ] Mobile responsive design
- [ ] Undo/Redo functionality
- [ ] Keyboard shortcuts
- [ ] Template library
- [ ] Cost estimation

---

Made with ❤️ using Next.js and React Three Fiber
