import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Inquiry from '@/lib/models/Inquiry';

export async function POST(req: Request) {
  try {
    await connectDB();
    const body = await req.json();
    const { name, email, company, subject, message } = body;

    if (!name || !email || !subject || !message) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const inquiry = await Inquiry.create({
      name,
      email,
      company,
      subject,
      message,
      status: 'new'
    });

    return NextResponse.json({ message: 'Inquiry received', inquiry }, { status: 201 });
  } catch (error: any) {
    if (error.name === 'MongooseServerSelectionError' || error.message.includes('ECONNREFUSED')) {
      console.warn('\x1b[33m%s\x1b[0m', `[Mock Mode] Database connection failed. Mocking successful inquiry...`);
      return NextResponse.json({ message: 'Mock inquiry received (Database offline)' }, { status: 201 });
    }
    console.error('Failed to create inquiry:', error);
    return NextResponse.json({ error: error.message || 'Failed to create inquiry' }, { status: 500 });
  }
}
