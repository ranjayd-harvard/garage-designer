import mongoose, { Schema, model, models } from 'mongoose';
import { ParkingGarage } from '@/types';

const ParkingSpotSchema = new Schema({
  id: { type: String, required: true },
  position: {
    x: { type: Number, required: true },
    y: { type: Number, required: true },
    z: { type: Number, required: true },
  },
  rotation: { type: Number, required: true },
  dimensions: {
    width: { type: Number, required: true },
    length: { type: Number, required: true },
  },
  type: {
    type: String,
    enum: ['standard', 'handicap', 'ev-charging', 'compact'],
    required: true,
  },
  status: {
    type: String,
    enum: ['available', 'occupied', 'reserved'],
    default: 'available',
  },
  floorLevel: { type: Number, required: true },
});

const LaneSchema = new Schema({
  id: { type: String, required: true },
  type: {
    type: String,
    enum: ['entrance', 'exit'],
    required: true,
  },
  position: {
    x: { type: Number, required: true },
    y: { type: Number, required: true },
    z: { type: Number, required: true },
  },
  width: { type: Number, required: true },
  length: { type: Number, required: true },
  direction: { type: Number, required: true },
  floorLevel: { type: Number, required: true },
});

const FloorSchema = new Schema({
  level: { type: Number, required: true },
  height: { type: Number, required: true },
  spots: [ParkingSpotSchema],
  lanes: [LaneSchema],
});

const ParkingGarageSchema = new Schema<ParkingGarage>(
  {
    name: { type: String, required: true },
    type: {
      type: String,
      enum: ['open', 'multi-story'],
      required: true,
    },
    floors: [FloorSchema],
    dimensions: {
      width: { type: Number, required: true },
      length: { type: Number, required: true },
      totalHeight: { type: Number, required: true },
    },
  },
  { timestamps: true }
);

export const GarageModel =
  models.ParkingGarage || model<ParkingGarage>('ParkingGarage', ParkingGarageSchema);
