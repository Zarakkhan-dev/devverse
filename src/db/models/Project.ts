import mongoose, { Schema, Document } from 'mongoose';

export interface IProject extends Document {
  title: string;
  description: string;
  techStack: string[];
  category: string;
  image: string;
  liveLink?: string;
  createdAt: Date;
}

const ProjectSchema: Schema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
  },
  techStack: {
    type: [String],
    required: true,
  },
  category: {
    type: String,
    enum: ['MERN', 'Next.js', 'React Native', '.NET', 'Python', 'AI', 'Mobile', 'Full Stack', 'Web'],
    required: true,
  },
  isFeatured: {
    type: Boolean,
    default: false,
  },
  image: {
    type: String,
    default: '',
  },
  liveLink: {
    type: String,
    default: '',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Project || mongoose.model<IProject>('Project', ProjectSchema);
