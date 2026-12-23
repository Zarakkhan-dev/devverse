import connectDB from '@/db/config';
import SiteInfo from '@/db/models/SiteInfo';

export type WorkingHour = {
  day: string;
  hours: string;
  closed?: boolean;
};

export type SiteInfoData = {
  address: string;
  emails: string[];
  phones: string[];
  workingHours: WorkingHour[];
};

export const defaultSiteInfo: SiteInfoData = {
  address: 'Remote',
  emails: ['zarak.khan.swe@gmail.com'],
  phones: ['+92-302-6061031'],
  workingHours: [
    { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM' },
    { day: 'Saturday', hours: '10:00 AM - 4:00 PM' },
    { day: 'Sunday', hours: '', closed: true },
  ],
};

export async function getSiteInfo(): Promise<SiteInfoData> {
  try {
    await connectDB();
    const siteInfo = await SiteInfo.findOne();
    if (!siteInfo) return defaultSiteInfo;

    const emails = (siteInfo.emails ?? []).filter(Boolean);
    const phones = (siteInfo.phones ?? []).filter(Boolean);
    const storedHours = (siteInfo.workingHours ?? []) as Array<{ day: string; hours?: string; closed?: boolean }>;
    const workingHours = storedHours.map((entry) => {
      const hours = entry.hours?.trim() ?? '';
      return { day: entry.day, hours, closed: Boolean(entry.closed) || !hours };
    });

    return {
      address: siteInfo.address?.trim() || defaultSiteInfo.address,
      emails: emails.length ? emails : defaultSiteInfo.emails,
      phones: phones.length ? phones : defaultSiteInfo.phones,
      workingHours: workingHours.length ? workingHours : defaultSiteInfo.workingHours,
    };
  } catch {
    return defaultSiteInfo;
  }
}
