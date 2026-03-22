import { NextResponse } from 'next/server';
import connectDB from '@/db/config';
import Application from '@/db/models/Application';

export async function POST(request: Request) {
  try {
    await connectDB();
    const { jobId, name, email, resume, coverLetter } = await request.json();

    if (!jobId || !name || !email || !resume) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    const application = new Application({
      jobId,
      name,
      email,
      resume,
      coverLetter: coverLetter || '',
    });

    await application.save();

    return NextResponse.json({
      message: 'Application submitted successfully',
      application,
    }, { status: 201 });
  } catch (error) {
    console.error('Application error:', error);
    return NextResponse.json(
      { error: 'Failed to submit application' },
      { status: 500 }
    );
  }
}
