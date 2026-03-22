import mongoose, { Schema, Document } from 'mongoose';

export interface ITestimonial extends Document {
  name: string;
  feedback: string;
  image: string;
  rating: number;
  company?: string;
  createdAt: Date;
}

const TestimonialSchema: Schema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true,
  },
  feedback: {
    type: String,
    required: true,
  },
  image: {
    type: String,
    default: '',
  },
  rating: {
    type: Number,
    default: 5,
    min: 1,
    max: 5,
  },
  company: {
    type: String,
    default: '',
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

export default mongoose.models.Testimonial || mongoose.model<ITestimonial>('Testimonial', TestimonialSchema);
