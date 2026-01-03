import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/mongodb';
import { GarageModel } from '@/lib/models';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const garage = await GarageModel.findById(params.id);
    
    if (!garage) {
      return NextResponse.json(
        { error: 'Garage not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(garage, { status: 200 });
  } catch (error) {
    console.error('Error fetching garage:', error);
    return NextResponse.json(
      { error: 'Failed to fetch garage' },
      { status: 500 }
    );
  }
}

export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const body = await request.json();
    const garage = await GarageModel.findByIdAndUpdate(
      params.id,
      body,
      { new: true, runValidators: true }
    );
    
    if (!garage) {
      return NextResponse.json(
        { error: 'Garage not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(garage, { status: 200 });
  } catch (error) {
    console.error('Error updating garage:', error);
    return NextResponse.json(
      { error: 'Failed to update garage' },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    await connectDB();
    const garage = await GarageModel.findByIdAndDelete(params.id);
    
    if (!garage) {
      return NextResponse.json(
        { error: 'Garage not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json({ message: 'Garage deleted successfully' }, { status: 200 });
  } catch (error) {
    console.error('Error deleting garage:', error);
    return NextResponse.json(
      { error: 'Failed to delete garage' },
      { status: 500 }
    );
  }
}
