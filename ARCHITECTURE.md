# Architecture Documentation

## System Overview

The 3D Parking Garage Designer is a full-stack web application that enables users to design and visualize parking structures in an interactive 3D environment.

## Architecture Layers

### 1. Presentation Layer (Frontend)

**Technology**: React 18 with Next.js 14 App Router

**Components**:
- `GarageViewer`: Main 3D canvas component
- `Toolbar`: Mode selection and floor navigation
- `PropertiesPanel`: Object property editor
- `ParkingSpotMesh`: 3D representation of parking spots
- `LaneMesh`: 3D representation of entrance/exit lanes
- `FloorPlane`: Floor surface rendering

**Styling**: Tailwind CSS with custom color scheme for different spot statuses

### 2. 3D Rendering Layer

**Technology**: React Three Fiber (React wrapper for Three.js)

**Features**:
- WebGL-based 3D rendering
- Interactive camera controls (OrbitControls)
- Real-time lighting and shadows
- Grid helpers for alignment
- Click detection for object selection

**Performance Optimizations**:
- Mesh instancing for repeated objects (future enhancement)
- Level-of-detail (LOD) rendering (future enhancement)
- Frustum culling (built into Three.js)

### 3. State Management Layer

**Technology**: Zustand

**Store Structure**:
```typescript
{
  garage: ParkingGarage | null,
  editorState: {
    selectedSpotId: string | null,
    selectedLaneId: string | null,
    currentFloor: number,
    mode: 'view' | 'add-spot' | 'add-lane' | 'edit' | 'delete',
    cameraPosition: [x, y, z]
  }
}
```

**Actions**:
- Garage CRUD operations
- Floor management
- Spot/lane creation and updates
- Editor mode switching
- Selection management

### 4. API Layer

**Technology**: Next.js API Routes (App Router)

**Endpoints**:

```
GET    /api/garages         - List all garages
POST   /api/garages         - Create new garage
GET    /api/garages/[id]    - Get specific garage
PUT    /api/garages/[id]    - Update garage
DELETE /api/garages/[id]    - Delete garage
```

**Response Format**:
```json
{
  "garage": { /* ParkingGarage object */ },
  "error": "Error message (if any)"
}
```

### 5. Data Layer

**Technology**: MongoDB with Mongoose ODM

**Collections**:
- `parkinggarages`: Main collection storing all garage designs

**Schema Design**:

```javascript
ParkingGarageSchema {
  name: String (required),
  type: Enum ['open', 'multi-story'],
  floors: [
    {
      level: Number,
      height: Number,
      spots: [ParkingSpot],
      lanes: [Lane]
    }
  ],
  dimensions: {
    width: Number,
    length: Number,
    totalHeight: Number
  },
  timestamps: true
}
```

**Indexing Strategy**:
- Index on `updatedAt` for sorting recent garages
- Index on `name` for search functionality (future)

## Data Flow

### Creating a Parking Spot

1. User clicks "Add Spot" tool in Toolbar
2. Mode changes to 'add-spot' in Zustand store
3. PropertiesPanel renders spot configuration form
4. User fills form and clicks "Add Spot"
5. Store action creates new ParkingSpot object
6. Spot added to current floor's spots array
7. GarageViewer re-renders with new spot
8. ParkingSpotMesh component renders 3D mesh
9. Optional: Save to MongoDB via API call

### Saving to Database

1. User clicks "Save" button
2. Current garage state extracted from Zustand
3. POST/PUT request to `/api/garages` endpoint
4. API route connects to MongoDB
5. Mongoose validates and saves document
6. Response returned with saved garage ID
7. UI updates with success message

### Loading from Database

1. User clicks "Load" button
2. GET request to `/api/garages`
3. API returns list of garages
4. User selects garage from list
5. GET request to `/api/garages/[id]`
6. Garage data loaded into Zustand store
7. GarageViewer re-renders entire 3D scene

## Component Hierarchy

```
App Layout (RootLayout)
└── Home Page
    ├── Header
    │   ├── Title
    │   └── Action Buttons (Save/Load)
    ├── Main Content
    │   ├── Toolbar
    │   │   ├── Mode Buttons
    │   │   └── Floor Controls
    │   ├── GarageViewer (Canvas)
    │   │   ├── Lighting
    │   │   ├── Grid
    │   │   ├── FloorPlane
    │   │   ├── ParkingSpotMesh[] (per spot)
    │   │   ├── LaneMesh[] (per lane)
    │   │   └── OrbitControls
    │   └── PropertiesPanel
    │       ├── Mode Info
    │       ├── Add Forms
    │       └── Selected Object Properties
    └── Footer (Status Bar)
```

## Key Design Decisions

### Why Zustand?

- Lightweight compared to Redux
- No boilerplate code required
- Works seamlessly with React hooks
- Perfect for medium-complexity state

### Why React Three Fiber?

- React-native way to work with Three.js
- Declarative 3D scene composition
- Automatic memory management
- Built-in hooks for animations and interactions

### Why MongoDB?

- Flexible schema for evolving garage designs
- JSON-like documents match JavaScript objects
- Easy to scale for multiple users
- Geospatial queries for future location features

### Why Next.js App Router?

- Server components for better performance
- Built-in API routes
- File-based routing
- Excellent TypeScript support
- Optimized production builds

## Security Considerations

### Current Implementation

- API routes are public (no authentication)
- Data validation via Mongoose schemas
- Environment variables for sensitive data

### Future Enhancements

- JWT-based authentication
- User ownership of garages
- Role-based access control (admin/user)
- Input sanitization for XSS prevention
- Rate limiting on API endpoints

## Performance Considerations

### Current Optimizations

- React Three Fiber's automatic optimization
- Conditional rendering of current floor only
- Lazy loading of API routes
- MongoDB connection pooling

### Future Optimizations

- Implement geometry instancing for identical spots
- Add viewport culling for large garages
- Compress MongoDB documents
- Add Redis caching for frequently accessed garages
- Implement pagination for garage lists

## Scalability Path

### Phase 1: Single User (Current)
- Local MongoDB or Atlas free tier
- Client-side state management
- Direct API calls

### Phase 2: Multi-User
- User authentication
- Per-user garage collections
- Sharing capabilities

### Phase 3: Enterprise
- Team collaboration features
- Real-time updates (WebSockets)
- Advanced analytics
- Export to CAD formats
- Integration with parking management systems

## Testing Strategy (Future)

### Unit Tests
- Component rendering tests (Jest + React Testing Library)
- Store action tests (Zustand testing utilities)
- API endpoint tests (Supertest)

### Integration Tests
- 3D scene rendering
- API + Database operations
- End-to-end user flows

### E2E Tests
- Playwright for browser automation
- User journey testing
- Cross-browser compatibility

## Deployment Options

### Development
```bash
npm run dev  # Port 3000
```

### Production - Vercel (Recommended)
```bash
npm run build
npm start
```

### Production - Docker
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

### Database
- MongoDB Atlas (managed, recommended)
- Self-hosted MongoDB
- AWS DocumentDB (compatible)

## Monitoring & Logging

### Client-Side
- Browser console errors
- React Error Boundaries (to be added)
- Performance metrics (Web Vitals)

### Server-Side
- API response times
- MongoDB query performance
- Error tracking (Sentry recommended)

## Dependencies Overview

### Core Dependencies
- `next`: 14.2.0 - Framework
- `react`: 18.3.1 - UI library
- `react-three/fiber`: 8.16.0 - 3D rendering
- `three`: 0.164.0 - 3D engine
- `zustand`: 4.5.0 - State management
- `mongoose`: 8.3.0 - MongoDB ODM

### Dev Dependencies
- `typescript`: 5.4.0
- `tailwindcss`: 3.4.0
- `eslint`: 8.57.0

## Future Architecture Enhancements

1. **Microservices Split**
   - Separate 3D rendering service
   - Dedicated garage management API
   - Analytics service

2. **Real-time Collaboration**
   - WebSocket server
   - Operational Transform for concurrent editing
   - Presence indicators

3. **Advanced Features**
   - AI-powered layout suggestions
   - Occupancy simulation
   - Revenue optimization algorithms
   - Integration with IoT sensors

4. **Mobile App**
   - React Native version
   - Native 3D rendering (react-native-webgl)
   - Offline mode with sync
