import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import connectDB from '@/db/config';
import SiteInfo from '@/db/models/SiteInfo';

const authMiddleware = async () => {
  const cookieStore = await cookies();
  const token = cookieStore.get('token')?.value;

  if (!token) {
    return { authorized: false };
  }

  const { jwtVerify } = await import('jose');
  const JWT_SECRET = new TextEncoder().encode(
    process.env.JWT_SECRET || 'devverse-secret-key-change-in-production'
  );

  try {
    await jwtVerify(token, JWT_SECRET);
    return { authorized: true };
  } catch {
    return { authorized: false };
  }
};

export async function GET() {
  try {
    await connectDB();
    let siteInfo = await SiteInfo.findOne();
    
    if (!siteInfo) {
      siteInfo = await SiteInfo.create({});
    }
    
    return NextResponse.json({ siteInfo }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch site info' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    await connectDB();
    const auth = await authMiddleware();
    
    if (!auth.authorized) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    let siteInfo = await SiteInfo.findOne();
    
    if (!siteInfo) {
      siteInfo = new SiteInfo(body);
    } else {
      Object.assign(siteInfo, body);
    }
    
    await siteInfo.save();
    return NextResponse.json({ siteInfo, message: 'Site info updated' }, { status: 200 });
  } catch (error) {
    console.error('Site info update error:', error);
    return NextResponse.json({ error: 'Failed to update site info' }, { status: 500 });
  }
}
