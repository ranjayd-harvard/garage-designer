/**
 * MongoDB Seed Script for Parking Garage Designer
 * Run this script to populate your database with sample multi-floor garages
 * 
 * Usage: node scripts/seedDatabase.js
 */

const mongoose = require('mongoose');

// MongoDB connection string
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/parking-garage';

// Use the same schema as in the app
const ParkingGarageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ['open', 'multi-story'], required: true },
  floors: [{
    level: { type: Number, required: true },
    height: { type: Number, required: true },
    spots: [{
      id: String,
      position: {
        x: Number,
        y: Number,
        z: Number,
      },
      rotation: Number,
      dimensions: {
        width: Number,
        length: Number,
      },
      type: { type: String, enum: ['standard', 'handicap', 'ev-charging', 'compact'] },
      status: { type: String, enum: ['available', 'occupied', 'reserved'] },
      floorLevel: Number,
    }],
    lanes: [{
      id: String,
      type: { type: String, enum: ['entrance', 'exit', 'bidirectional'] },
      position: {
        x: Number,
        y: Number,
        z: Number,
      },
      width: Number,
      length: Number,
      direction: Number,
      floorLevel: Number,
    }],
    kiosks: [{
      id: String,
      type: { type: String, enum: ['entry', 'exit', 'payment', 'staircase', 'elevator'] },
      position: {
        x: Number,
        y: Number,
        z: Number,
      },
      rotation: Number,
      floorLevel: Number,
    }],
  }],
  dimensions: {
    width: { type: Number, required: true },
    length: { type: Number, required: true },
    totalHeight: { type: Number, required: true },
  },
}, { timestamps: true });

const ParkingGarage = mongoose.model('ParkingGarage', ParkingGarageSchema);

// Sample garage data
const sampleGarages = [
  {
    name: 'Downtown Plaza Parking',
    type: 'multi-story',
    dimensions: { width: 80, length: 100, totalHeight: 12 },
    floors: [
      {
        level: 0,
        height: 4,
        spots: [
          { id: 'S-001', position: { x: -30, y: 0, z: -40 }, rotation: 0, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'occupied', floorLevel: 0 },
          { id: 'S-002', position: { x: -30, y: 0, z: -33 }, rotation: 0, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'available', floorLevel: 0 },
          { id: 'S-003', position: { x: -30, y: 0, z: -26 }, rotation: 0, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'available', floorLevel: 0 },
          { id: 'S-004', position: { x: -30, y: 0, z: -19 }, rotation: 0, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'reserved', floorLevel: 0 },
          { id: 'S-005', position: { x: -30, y: 0, z: -12 }, rotation: 0, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'available', floorLevel: 0 },
          { id: 'S-006', position: { x: -30, y: 0, z: -5 }, rotation: 0, dimensions: { width: 3.6, length: 5 }, type: 'handicap', status: 'available', floorLevel: 0 },
          { id: 'S-007', position: { x: -30, y: 0, z: 2 }, rotation: 0, dimensions: { width: 3.6, length: 5 }, type: 'handicap', status: 'available', floorLevel: 0 },
          { id: 'S-008', position: { x: -20, y: 0, z: -40 }, rotation: 180, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'available', floorLevel: 0 },
          { id: 'S-009', position: { x: -20, y: 0, z: -33 }, rotation: 180, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'occupied', floorLevel: 0 },
          { id: 'S-010', position: { x: -20, y: 0, z: -26 }, rotation: 180, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'available', floorLevel: 0 },
          { id: 'S-011', position: { x: -20, y: 0, z: -19 }, rotation: 180, dimensions: { width: 2.5, length: 5 }, type: 'ev-charging', status: 'occupied', floorLevel: 0 },
          { id: 'S-012', position: { x: -20, y: 0, z: -12 }, rotation: 180, dimensions: { width: 2.5, length: 5 }, type: 'ev-charging', status: 'available', floorLevel: 0 },
          { id: 'S-013', position: { x: -20, y: 0, z: -5 }, rotation: 180, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'available', floorLevel: 0 },
          { id: 'S-014', position: { x: 10, y: 0, z: -35 }, rotation: 90, dimensions: { width: 2.2, length: 4.5 }, type: 'compact', status: 'available', floorLevel: 0 },
          { id: 'S-015', position: { x: 15, y: 0, z: -35 }, rotation: 90, dimensions: { width: 2.2, length: 4.5 }, type: 'compact', status: 'occupied', floorLevel: 0 },
          { id: 'S-016', position: { x: 20, y: 0, z: -35 }, rotation: 90, dimensions: { width: 2.2, length: 4.5 }, type: 'compact', status: 'available', floorLevel: 0 },
          { id: 'S-017', position: { x: 25, y: 0, z: -35 }, rotation: 90, dimensions: { width: 2.2, length: 4.5 }, type: 'compact', status: 'available', floorLevel: 0 },
        ],
        lanes: [
          { id: 'L-001', type: 'entrance', position: { x: -35, y: 0, z: 40 }, width: 5, length: 15, direction: 0, floorLevel: 0 },
          { id: 'L-002', type: 'exit', position: { x: -15, y: 0, z: 40 }, width: 5, length: 15, direction: 0, floorLevel: 0 },
          { id: 'L-003', type: 'bidirectional', position: { x: -25, y: 0, z: 10 }, width: 8, length: 40, direction: 90, floorLevel: 0 },
        ],
        kiosks: [
          { id: 'K-001', type: 'entry', position: { x: -35, y: 0, z: 30 }, rotation: 0, floorLevel: 0 },
          { id: 'K-002', type: 'exit', position: { x: -15, y: 0, z: 30 }, rotation: 0, floorLevel: 0 },
          { id: 'ST-001', type: 'staircase', position: { x: 35, y: 0, z: 35 }, rotation: 0, floorLevel: 0 },
          { id: 'EL-001', type: 'elevator', position: { x: 35, y: 0, z: 25 }, rotation: 0, floorLevel: 0 },
        ],
      },
      {
        level: 1,
        height: 4,
        spots: [
          { id: 'S-018', position: { x: -30, y: 0, z: -40 }, rotation: 0, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'available', floorLevel: 1 },
          { id: 'S-019', position: { x: -30, y: 0, z: -33 }, rotation: 0, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'occupied', floorLevel: 1 },
          { id: 'S-020', position: { x: -30, y: 0, z: -26 }, rotation: 0, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'available', floorLevel: 1 },
          { id: 'S-021', position: { x: -30, y: 0, z: -19 }, rotation: 0, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'available', floorLevel: 1 },
          { id: 'S-022', position: { x: -30, y: 0, z: -12 }, rotation: 0, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'reserved', floorLevel: 1 },
          { id: 'S-023', position: { x: -20, y: 0, z: -40 }, rotation: 180, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'available', floorLevel: 1 },
          { id: 'S-024', position: { x: -20, y: 0, z: -33 }, rotation: 180, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'available', floorLevel: 1 },
          { id: 'S-025', position: { x: -20, y: 0, z: -26 }, rotation: 180, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'occupied', floorLevel: 1 },
        ],
        lanes: [
          { id: 'L-004', type: 'bidirectional', position: { x: -25, y: 0, z: 10 }, width: 8, length: 40, direction: 90, floorLevel: 1 },
        ],
        kiosks: [
          { id: 'ST-002', type: 'staircase', position: { x: 35, y: 0, z: 35 }, rotation: 0, floorLevel: 1 },
          { id: 'EL-002', type: 'elevator', position: { x: 35, y: 0, z: 25 }, rotation: 0, floorLevel: 1 },
        ],
      },
      {
        level: 2,
        height: 4,
        spots: [
          { id: 'S-026', position: { x: -30, y: 0, z: -40 }, rotation: 0, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'available', floorLevel: 2 },
          { id: 'S-027', position: { x: -30, y: 0, z: -33 }, rotation: 0, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'available', floorLevel: 2 },
          { id: 'S-028', position: { x: -30, y: 0, z: -26 }, rotation: 0, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'available', floorLevel: 2 },
        ],
        lanes: [
          { id: 'L-005', type: 'bidirectional', position: { x: -25, y: 0, z: 10 }, width: 8, length: 40, direction: 90, floorLevel: 2 },
        ],
        kiosks: [
          { id: 'ST-003', type: 'staircase', position: { x: 35, y: 0, z: 35 }, rotation: 0, floorLevel: 2 },
          { id: 'EL-003', type: 'elevator', position: { x: 35, y: 0, z: 25 }, rotation: 0, floorLevel: 2 },
        ],
      },
    ],
  },
  {
    name: 'Airport Long-Term Parking',
    type: 'multi-story',
    dimensions: { width: 120, length: 120, totalHeight: 15 },
    floors: [
      {
        level: 0,
        height: 5,
        spots: [
          { id: 'S-029', position: { x: -50, y: 0, z: -50 }, rotation: 0, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'occupied', floorLevel: 0 },
          { id: 'S-030', position: { x: -50, y: 0, z: -43 }, rotation: 0, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'occupied', floorLevel: 0 },
          { id: 'S-031', position: { x: -50, y: 0, z: -36 }, rotation: 0, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'occupied', floorLevel: 0 },
          { id: 'S-032', position: { x: -50, y: 0, z: -29 }, rotation: 0, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'available', floorLevel: 0 },
          { id: 'S-033', position: { x: -50, y: 0, z: -22 }, rotation: 0, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'available', floorLevel: 0 },
          { id: 'S-034', position: { x: -40, y: 0, z: -50 }, rotation: 180, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'available', floorLevel: 0 },
          { id: 'S-035', position: { x: -40, y: 0, z: -43 }, rotation: 180, dimensions: { width: 2.5, length: 5 }, type: 'ev-charging', status: 'occupied', floorLevel: 0 },
          { id: 'S-036', position: { x: -40, y: 0, z: -36 }, rotation: 180, dimensions: { width: 2.5, length: 5 }, type: 'ev-charging', status: 'available', floorLevel: 0 },
        ],
        lanes: [
          { id: 'L-006', type: 'entrance', position: { x: -50, y: 0, z: 50 }, width: 6, length: 20, direction: 0, floorLevel: 0 },
          { id: 'L-007', type: 'exit', position: { x: -30, y: 0, z: 50 }, width: 6, length: 20, direction: 0, floorLevel: 0 },
          { id: 'L-008', type: 'bidirectional', position: { x: 0, y: 0, z: 0 }, width: 10, length: 60, direction: 90, floorLevel: 0 },
        ],
        kiosks: [
          { id: 'K-003', type: 'entry', position: { x: -50, y: 0, z: 40 }, rotation: 0, floorLevel: 0 },
          { id: 'K-004', type: 'payment', position: { x: -30, y: 0, z: 40 }, rotation: 0, floorLevel: 0 },
          { id: 'ST-004', type: 'staircase', position: { x: 50, y: 0, z: 50 }, rotation: 0, floorLevel: 0 },
          { id: 'EL-004', type: 'elevator', position: { x: 50, y: 0, z: 40 }, rotation: 0, floorLevel: 0 },
          { id: 'EL-005', type: 'elevator', position: { x: 50, y: 0, z: 30 }, rotation: 0, floorLevel: 0 },
        ],
      },
    ],
  },
  {
    name: 'Shopping Mall Underground Parking',
    type: 'multi-story',
    dimensions: { width: 100, length: 150, totalHeight: 8 },
    floors: [
      {
        level: 0,
        height: 4,
        spots: [
          { id: 'S-037', position: { x: -40, y: 0, z: -60 }, rotation: 90, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'occupied', floorLevel: 0 },
          { id: 'S-038', position: { x: -35, y: 0, z: -60 }, rotation: 90, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'occupied', floorLevel: 0 },
          { id: 'S-039', position: { x: -30, y: 0, z: -60 }, rotation: 90, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'available', floorLevel: 0 },
          { id: 'S-040', position: { x: -25, y: 0, z: -60 }, rotation: 90, dimensions: { width: 2.5, length: 5 }, type: 'ev-charging', status: 'occupied', floorLevel: 0 },
          { id: 'S-041', position: { x: -20, y: 0, z: -60 }, rotation: 90, dimensions: { width: 2.5, length: 5 }, type: 'ev-charging', status: 'available', floorLevel: 0 },
          { id: 'S-042', position: { x: -15, y: 0, z: -60 }, rotation: 90, dimensions: { width: 3.6, length: 5 }, type: 'handicap', status: 'available', floorLevel: 0 },
        ],
        lanes: [
          { id: 'L-009', type: 'entrance', position: { x: -40, y: 0, z: 60 }, width: 7, length: 25, direction: 0, floorLevel: 0 },
          { id: 'L-010', type: 'exit', position: { x: -20, y: 0, z: 60 }, width: 7, length: 25, direction: 0, floorLevel: 0 },
          { id: 'L-011', type: 'bidirectional', position: { x: 0, y: 0, z: 0 }, width: 12, length: 80, direction: 0, floorLevel: 0 },
        ],
        kiosks: [
          { id: 'K-005', type: 'entry', position: { x: -40, y: 0, z: 50 }, rotation: 0, floorLevel: 0 },
          { id: 'K-006', type: 'exit', position: { x: -20, y: 0, z: 50 }, rotation: 0, floorLevel: 0 },
          { id: 'ST-005', type: 'staircase', position: { x: 45, y: 0, z: -60 }, rotation: 0, floorLevel: 0 },
          { id: 'ST-006', type: 'staircase', position: { x: 45, y: 0, z: 60 }, rotation: 0, floorLevel: 0 },
          { id: 'EL-006', type: 'elevator', position: { x: 40, y: 0, z: -60 }, rotation: 0, floorLevel: 0 },
          { id: 'EL-007', type: 'elevator', position: { x: 40, y: 0, z: 60 }, rotation: 0, floorLevel: 0 },
        ],
      },
      {
        level: 1,
        height: 4,
        spots: [
          { id: 'S-043', position: { x: -40, y: 0, z: -60 }, rotation: 90, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'available', floorLevel: 1 },
          { id: 'S-044', position: { x: -35, y: 0, z: -60 }, rotation: 90, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'available', floorLevel: 1 },
          { id: 'S-045', position: { x: -30, y: 0, z: -60 }, rotation: 90, dimensions: { width: 2.5, length: 5 }, type: 'standard', status: 'occupied', floorLevel: 1 },
        ],
        lanes: [
          { id: 'L-012', type: 'bidirectional', position: { x: 0, y: 0, z: 0 }, width: 12, length: 80, direction: 0, floorLevel: 1 },
        ],
        kiosks: [
          { id: 'ST-007', type: 'staircase', position: { x: 45, y: 0, z: -60 }, rotation: 0, floorLevel: 1 },
          { id: 'ST-008', type: 'staircase', position: { x: 45, y: 0, z: 60 }, rotation: 0, floorLevel: 1 },
          { id: 'EL-008', type: 'elevator', position: { x: 40, y: 0, z: -60 }, rotation: 0, floorLevel: 1 },
          { id: 'EL-009', type: 'elevator', position: { x: 40, y: 0, z: 60 }, rotation: 0, floorLevel: 1 },
        ],
      },
    ],
  },
];

async function seedDatabase() {
  try {
    console.log('Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB successfully!');

    console.log('Clearing existing garages...');
    await ParkingGarage.deleteMany({});

    console.log('Inserting sample garages...');
    const inserted = await ParkingGarage.insertMany(sampleGarages);

    console.log(`\n✅ Successfully seeded ${inserted.length} garages!\n`);
    console.log('Garages created:');
    inserted.forEach((g, i) => {
      const totalSpots = g.floors.reduce((acc, f) => acc + f.spots.length, 0);
      const totalLanes = g.floors.reduce((acc, f) => acc + f.lanes.length, 0);
      const totalKiosks = g.floors.reduce((acc, f) => acc + f.kiosks.length, 0);
      console.log(`\n${i + 1}. ${g.name}`);
      console.log(`   📁 ${g.floors.length} floors`);
      console.log(`   🚗 ${totalSpots} parking spots`);
      console.log(`   🛣️  ${totalLanes} lanes`);
      console.log(`   🏢 ${totalKiosks} infrastructure items`);
    });

    console.log('\n✨ Database seeding complete!');
    console.log('Run "npm run dev" and select a garage from the dropdown to view.\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
