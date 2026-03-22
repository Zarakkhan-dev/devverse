import mongoose, { Schema, Document } from 'mongoose';

export interface IJob extends Document {
  title: string;
  description: string;
  requirements: string[];
  type: string;
  location: string;
  salary?: string;
  isActive: boolean;
  createdAt: Date;
}

const JobSchema: Schema = new Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  requirements: {
    type: [String],
    required: true,
  },
  type: {
    type: String,
    enum: ['Full-time', 'Part-time', 'Internship', 'Contract'],
    required: true,
  },
  location: {
    type: String,
    enum: ['Remote', 'Onsite', 'Hybrid'],
    required: true,
  },
  salary: {
    type: String,
    default: 'Not disclosed',
  },
  isActive: {
    type: Boolean,
    default: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Job || mongoose.model<IJob>('Job', JobSchema);
