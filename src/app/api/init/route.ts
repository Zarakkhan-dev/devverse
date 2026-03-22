import { NextResponse } from 'next/server';
import connectDB from '@/db/config';
import User from '@/db/models/User';

export async function POST(request: Request) {
  try {
    await connectDB();
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { error: 'Email and password are required' },
        { status: 400 }
      );
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { message: 'Admin user already exists' },
        { status: 200 }
      );
    }

    const user = new User({
      email,
      password,
      role: 'admin',
    });

    await user.save();

    return NextResponse.json({
      message: 'Admin user created successfully',
      user: { email: user.email, role: user.role },
    });
  } catch (error) {
    console.error('Init error:', error);
    return NextResponse.json(
      { error: 'Failed to create admin user' },
      { status: 500 }
    );
  }
}
