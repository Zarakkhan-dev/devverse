import mongoose, { Schema, Document } from 'mongoose';

export interface IEmailTemplate extends Document {
  name: string;
  subject: string;
  content: string;
  type: 'admin-notification' | 'user-confirmation';
  isActive: boolean;
  updatedAt: Date;
  createdAt: Date;
}

const EmailTemplateSchema: Schema = new Schema({
  name: { type: String, required: true, trim: true },
  subject: { type: String, required: true },
  content: { type: String, required: true },
  type: { type: String, required: true, enum: ['admin-notification', 'user-confirmation'] },
  isActive: { type: Boolean, default: true },
  updatedAt: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.EmailTemplate || mongoose.model<IEmailTemplate>('EmailTemplate', EmailTemplateSchema);
