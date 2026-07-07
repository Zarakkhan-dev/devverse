import mongoose, { Schema, Document } from 'mongoose';

export interface ISkill extends Document {
  category: string;
  name: string;
  order: number;
  createdAt: Date;
}

const SkillSchema: Schema = new Schema({
  category: { type: String, required: true, trim: true },
  name: { type: String, required: true, trim: true },
  order: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },
});

export default mongoose.models.Skill || mongoose.model<ISkill>('Skill', SkillSchema);
