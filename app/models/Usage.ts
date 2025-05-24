import mongoose from 'mongoose';

export interface IUsage {
  userId: string;
  apiKeyId: mongoose.Types.ObjectId;
  endpoint: string;
  timestamp: Date;
  statusCode: number;
  requestParams: Record<string, object>;
  responseTime: number;
}

const usageSchema = new mongoose.Schema<IUsage>({
  userId: { type:String, ref: 'User', required: true },
  apiKeyId: { type: mongoose.Schema.Types.ObjectId, ref: 'APIKey', required: true },
  endpoint: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  statusCode: { type: Number, required: true },
  requestParams: { type: Map, of: mongoose.Schema.Types.Mixed },
  responseTime: { type: Number, required: true }
});

// Index for querying usage within time windows
usageSchema.index({ userId: 1, timestamp: -1 });
usageSchema.index({ apiKeyId: 1, timestamp: -1 });

const usage = mongoose.models.Usage || mongoose.model<IUsage>('Usage', usageSchema);
export const Usage = usage/* mongoose.models.Usage || */ 