import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { jwtVerify } from 'jose';
import connectDB from '@/db/config';
import Skill from '@/db/models/Skill';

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
    const skills = await Skill.find().sort({ order: 1, name: 1 });
    return NextResponse.json({ skills }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch skills' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    if (!await verifyAuth()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    await connectDB();
    const { category, name, order } = await request.json();
    if (!category || !name) return NextResponse.json({ error: 'Category and name are required' }, { status: 400 });
    const skill = new Skill({ category, name, order: order || 0 });
    await skill.save();
    return NextResponse.json({ skill, message: 'Skill created' }, { status: 201 });
  } catch {
    return NextResponse.json({ error: 'Failed to create skill' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    if (!await verifyAuth()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    await connectDB();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    const body = await request.json();
    if (!id) return NextResponse.json({ error: 'Skill ID required' }, { status: 400 });
    const skill = await Skill.findByIdAndUpdate(id, body, { new: true });
    if (!skill) return NextResponse.json({ error: 'Skill not found' }, { status: 404 });
    return NextResponse.json({ skill, message: 'Skill updated' }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Failed to update skill' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    if (!await verifyAuth()) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    await connectDB();
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'Skill ID required' }, { status: 400 });
    await Skill.findByIdAndDelete(id);
    return NextResponse.json({ message: 'Skill deleted' }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Failed to delete skill' }, { status: 500 });
  }
}
