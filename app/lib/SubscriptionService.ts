import { User, SubscriptionPlan, IUser } from '../models/User';
import { Usage } from '../models/Usage';
import { APIKey } from '../models/APIKey';
import mongoose from 'mongoose';
import connectDB from '../api/v1/lib/mongodb';

export class SubscriptionService {
  private static instance: SubscriptionService;
  
  private constructor() {}

  static getInstance(): SubscriptionService {
    
    if (!SubscriptionService.instance) {
      SubscriptionService.instance = new SubscriptionService();
    }
    return SubscriptionService.instance;
  }

  getPlanLimit(plan: SubscriptionPlan): number {
    const limits: Record<SubscriptionPlan, number> = {
      free: 100,
      pro: 5000,
      enterprise: Infinity
    };
    return limits[plan.toLowerCase() as SubscriptionPlan];
  }

  async upgradePlan(userId: string, newPlan: SubscriptionPlan): Promise<void> {
    await User.findByIdAndUpdate(userId, { subscriptionPlan: newPlan });
  }

  async getCurrentUsage(userId: string, timeWindow: Date = new Date(Date.now() - 24 * 60 * 60 * 1000)): Promise<number> {
    if (!userId) throw new Error('User ID is required');
   await connectDB();
    const usage = await Usage.countDocuments({
      userId: new mongoose.Types.ObjectId(userId),
      timestamp: { $gte: timeWindow }
    });
    return usage;
  }

  async getRemainingCredits(userId: string): Promise<number> {
    const userDoc = await User.findById(userId);
    if (!userDoc) throw new Error('User not found');
    
    const user = userDoc.toObject() as IUser;
   

    return Math.max(0, this.getPlanLimit(user.subscriptionPlan) - await this.getCurrentUsage(userId));
  }
  async getApiKey(userId: string): Promise<string | null> {
    console.log('Fetching API key for user:', userId);
    const key = await APIKey.findOne({ userId: new mongoose.Types.ObjectId(userId), isActive: true });
    return key ? key.key : null;
  }
  
  async createApiKey(userId: string): Promise<string> {
    const existingKey = await APIKey.findOne({ userId: new mongoose.Types.ObjectId(userId) });

    if (existingKey) {
      return existingKey.key;
    }
    const key = this.generateApiKey();
    await APIKey.create({
      key,
      userId: new mongoose.Types.ObjectId(userId),
      isActive: true
    });

    return key;
  }

  async regenerateApiKey(userId: string, oldKey: string): Promise<string> {
    const newKey = this.generateApiKey();
    await APIKey.findOneAndUpdate(
      { userId: new mongoose.Types.ObjectId(userId), key: oldKey },
      { key: newKey, lastUsed: new Date() }
    );
    return newKey;
  }

  async deactivateApiKey(userId: string, key: string): Promise<void> {
    await APIKey.findOneAndUpdate(
      { userId: new mongoose.Types.ObjectId(userId), key },
      { isActive: false }
    );
  }

  private generateApiKey(): string {
    const bytes = crypto.getRandomValues(new Uint8Array(32));
    return Array.from(bytes)
      .map(b => b.toString(16).padStart(2, '0'))
      .join('');
  }

  async getUsageStats(userId: string): Promise<{
    today: number;
    thisMonth: number;
    total: number;
  }> {
    await connectDB();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const thisMonth = new Date();
    thisMonth.setDate(1);
    thisMonth.setHours(0, 0, 0, 0);

    const [todayCount, monthCount, totalCount] = await Promise.all([
      Usage.countDocuments({
        userId: new mongoose.Types.ObjectId(userId),
        timestamp: { $gte: today }
      }),
      Usage.countDocuments({
        userId: new mongoose.Types.ObjectId(userId),
        timestamp: { $gte: thisMonth }
      }),
      Usage.countDocuments({
        userId: new mongoose.Types.ObjectId(userId)
      })
    ]);

    return {
      today: todayCount,
      thisMonth: monthCount,
      total: totalCount
    };
  }
}