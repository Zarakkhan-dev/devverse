import { NextResponse } from 'next/server';
import connectDB from '@/db/config';
import Job from '@/db/models/Job';
import { getDataFromCookie } from '@/lib/auth';

export async function GET() {
  try {
    await connectDB();
    const jobs = await Job.find().sort({ createdAt: -1 });
    return NextResponse.json({ jobs }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch jobs' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    await connectDB();
    const tokenUser = getDataFromCookie();
    
    if (!tokenUser) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { title, description, requirements, type, location, salary, isActive } = body;

    if (!title || !description || !requirements || !type || !location) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const job = new Job({
      title,
      description,
      requirements,
      type,
      location,
      salary: salary || 'Not disclosed',
      isActive: isActive !== undefined ? isActive : true,
    });

    await job.save();
    return NextResponse.json({ job, message: 'Job created' }, { status: 201 });
  } catch (error) {
    console.error('Job creation error:', error);
    return NextResponse.json({ error: 'Failed to create job' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    await connectDB();
    const tokenUser = getDataFromCookie();
    
    if (!tokenUser) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const body = await request.json();

    if (!id) {
      return NextResponse.json({ error: 'Job ID required' }, { status: 400 });
    }

    const job = await Job.findByIdAndUpdate(id, body, { new: true });
    
    if (!job) {
      return NextResponse.json({ error: 'Job not found' }, { status: 404 });
    }

    return NextResponse.json({ job, message: 'Job updated' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update job' }, { status: 500 });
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
      return NextResponse.json({ error: 'Job ID required' }, { status: 400 });
    }

    await Job.findByIdAndDelete(id);
    return NextResponse.json({ message: 'Job deleted' }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to delete job' }, { status: 500 });
  }
}
