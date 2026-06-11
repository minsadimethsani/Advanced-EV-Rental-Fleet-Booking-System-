import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Vehicle from '@/lib/models/Vehicle';

const fallbackData = [
  {
    _id: '64a0f1b2c8b1f8e1a1a10001',
    make: 'Tesla',
    model: 'Model S Plaid',
    year: 2024,
    category: 'Sedan',
    batteryCapacity: 100,
    range: 637,
    currentChargeLevel: 95,
    dailyRate: 150,
    chargingSpecifications: '250kW Supercharging, 0-80% in 27 mins',
    images: ['/images/premium_ev_sedan.png'],
    features: ['Autopilot', 'Premium Audio', 'Glass Roof']
  },
  {
    _id: '64a0f1b2c8b1f8e1a1a10002',
    make: 'Rivian',
    model: 'R1S',
    year: 2024,
    category: 'SUV',
    batteryCapacity: 135,
    range: 508,
    currentChargeLevel: 88,
    dailyRate: 180,
    chargingSpecifications: '220kW DC Fast Charging',
    images: ['/images/premium_ev_suv.png'],
    features: ['Off-road Package', '7 Seats', 'Air Suspension']
  },
  {
    _id: '64a0f1b2c8b1f8e1a1a10003',
    make: 'Porsche',
    model: 'Taycan Turbo S',
    year: 2024,
    category: 'Sports',
    batteryCapacity: 93.4,
    range: 400,
    currentChargeLevel: 100,
    dailyRate: 250,
    chargingSpecifications: '270kW 800V Architecture',
    images: ['/images/premium_ev_sports.png'],
    features: ['Sport Chrono', 'Adaptive Suspension', 'Leather Interior']
  }
];

export async function GET() {
  try {
    await connectDB();
    
    const vehicles = await Vehicle.find({ status: 'available' });
    
    // If database is empty, return some premium dummy data for demonstration
    if (vehicles.length === 0) {
      return NextResponse.json(fallbackData, { status: 200 });
    }

    return NextResponse.json(vehicles, { status: 200 });
  } catch (error: any) {
    // If the database connection is refused or offline, silently fallback to dummy data 
    // instead of crashing the UI or spamming errors.
    console.warn('\x1b[33m%s\x1b[0m', `[Mock Mode] Database connection failed (${error.message}). Serving fallback vehicles...`);
    return NextResponse.json(fallbackData, { status: 200 });
  }
}
