import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { GarageModel } from '@/lib/models';

export async function GET() {
  try {
    await connectDB();
    const garages = await GarageModel.find({}).sort({ updatedAt: -1 });
    return NextResponse.json(garages, { status: 200 });
  } catch (error) {
    console.error('Error fetching garages:', error);
    return NextResponse.json(
      { error: 'Failed to fetch garages' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    await connectDB();
    const body = await request.json();
    const garage = await GarageModel.create(body);
    return NextResponse.json(garage, { status: 201 });
  } catch (error) {
    console.error('Error creating garage:', error);
    return NextResponse.json(
      { error: 'Failed to create garage' },
      { status: 500 }
    );
  }
}
