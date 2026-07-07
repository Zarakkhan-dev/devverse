import mongoose, { Schema, Document } from 'mongoose';

export interface ISocialLink {
  platform: string;
  url: string;
  enabled: boolean;
}

export interface IWorkingHours {
  day: string;
  hours: string;
  closed?: boolean;
}

export interface ISiteInfo extends Document {
  companyName: string;
  tagline: string;
  description: string;
  address: string;
  emails: string[];
  phones: string[];
  siteUrl: string;
  workingHours: IWorkingHours[];
  socialLinks: ISocialLink[];
  updatedAt: Date;
}

const WorkingHoursSchema = new Schema({
  day: { type: String, required: true },
  hours: { type: String, default: '' },
  closed: { type: Boolean, default: false },
});

const SocialLinkSchema = new Schema({
  platform: { type: String, required: true },
  url: { type: String, default: '' },
  enabled: { type: Boolean, default: true },
});

const SiteInfoSchema: Schema = new Schema({
  companyName: {
    type: String,
    default: 'Devverse IT Solution',
  },
  tagline: {
    type: String,
    default: 'Innovation Hub',
  },
  description: {
    type: String,
    default: 'Building exceptional digital experiences with cutting-edge technology. We transform ideas into powerful, scalable solutions that drive business growth.',
  },
  address: {
    type: String,
    default: '123 Tech Avenue, Innovation District\nSan Francisco, CA 94102',
  },
  emails: {
    type: [String],
    default: ['hello@devverse.tech', 'careers@devverse.tech'],
  },
  phones: {
    type: [String],
    default: ['+1 (555) 123-4567'],
  },
  siteUrl: {
    type: String,
    default: 'https://devverseit.com',
  },
  workingHours: {
    type: [WorkingHoursSchema],
    default: [
      { day: 'Monday - Friday', hours: '9:00 AM - 6:00 PM', closed: false },
      { day: 'Saturday', hours: '10:00 AM - 4:00 PM', closed: false },
      { day: 'Sunday', hours: '', closed: true },
    ],
  },
  socialLinks: {
    type: [SocialLinkSchema],
    default: [
      { platform: 'github', url: '', enabled: true },
      { platform: 'twitter', url: '', enabled: true },
      { platform: 'linkedin', url: '', enabled: true },
      { platform: 'email', url: '', enabled: true },
    ],
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

SiteInfoSchema.pre('save', function () {
  this.updatedAt = new Date();
});

export default mongoose.models.SiteInfo || mongoose.model<ISiteInfo>('SiteInfo', SiteInfoSchema);
