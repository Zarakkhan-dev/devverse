import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { jwtVerify } from 'jose';
import connectDB from '@/db/config';
import Perk from '@/db/models/Perk';

const JWT_SECRET = new TextEncoder().encode(
  process.env.JWT_SECRET || 'devverse-secret-key-change-in-production'
);

async function verifyAuth() {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;
  if (!token) return false;
  try { await jwtVerify(token, JWT_SECRET); return true; }
  catch { return false; }
}

export async function GET() {
  try {
    await connectDB();
    const perks = await Perk.find({ isActive: true }).sort({ order: 1 });
    return NextResponse.json({ perks }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch perks' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    if (!await verifyAuth()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    await connectDB();
    const { title, description, icon, order, isActive } = await request.json();
    if (!title || !description) return NextResponse.json({ error: 'Title and description are required' }, { status: 400 });
    const perk = new Perk({ title, description, icon: icon || 'Zap', order: order || 0, isActive });
    await perk.save();
    return NextResponse.json({ perk, message: 'Perk created' }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to create perk' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    if (!await verifyAuth()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    await connectDB();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const body = await request.json();
    if (!id) return NextResponse.json({ error: 'Perk ID required' }, { status: 400 });
    const perk = await Perk.findByIdAndUpdate(id, body, { new: true });
    if (!perk) return NextResponse.json({ error: 'Perk not found' }, { status: 404 });
    return NextResponse.json({ perk, message: 'Perk updated' }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Failed to update perk' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    if (!await verifyAuth()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    await connectDB();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'Perk ID required' }, { status: 400 });
    await Perk.findByIdAndDelete(id);
    return NextResponse.json({ message: 'Perk deleted' }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Failed to delete perk' }, { status: 500 });
  }
}
