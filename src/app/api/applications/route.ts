import { NextResponse } from 'next/server';
import connectDB from '@/db/config';
import Application from '@/db/models/Application';
import { getDataFromCookie } from '@/lib/auth';

export async function GET() {
  try {
    await connectDB();
    const tokenUser = getDataFromCookie();
    
    if (!tokenUser) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const applications = await Application.find()
      .populate('jobId', 'title')
      .sort({ createdAt: -1 });

    return NextResponse.json({ applications }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch applications' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    await connectDB();
    const tokenUser = getDataFromCookie();
    
    if (!tokenUser) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'Application ID required' }, { status: 400 });
    }

    await Application.findByIdAndDelete(id);
    return NextResponse.json({ message: 'Application deleted' }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Failed to delete application' }, { status: 500 });
  }
}
