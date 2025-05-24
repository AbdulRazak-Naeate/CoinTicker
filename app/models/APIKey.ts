import mongoose from 'mongoose';

export interface IAPIKey {
  key: string;
  userId: mongoose.Types.ObjectId;
  isActive: boolean;
  lastUsed: Date;
  createdAt: Date;
  updatedAt: Date;
  forceUpdate: string; // Optional field to force write
}

const apiKeySchema = new mongoose.Schema<IAPIKey>({
  key: { type: String, required: true, unique: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  isActive: { type: Boolean, default: true },
  lastUsed: { type: Date, default: Date.now },
  forceUpdate: { type: String, default: 'ewehdd' }, // Dummy field to force write
}, {
  timestamps: true
});
const apikey = mongoose.models.APIKey || mongoose.model<IAPIKey>('APIKey', apiKeySchema);
export const APIKey =  apikey