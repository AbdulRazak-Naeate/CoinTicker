
import mongoose from 'mongoose';

import type { APIKey as APIKeyType } from '@/app/types/piAuth';
import { IUser, SubscriptionPlan, User } from '@/app/models/User';
import { APIKey } from '@/app/models/APIKey';
import { Usage } from '@/app/models/Usage';
export const revalidate = 0; // this is the new line added

export class SubscriptionServices {
  private static instance: SubscriptionServices;
  
  private constructor() {}

  static getInstance(): SubscriptionServices {
    if (!SubscriptionServices.instance) {
      SubscriptionServices.instance = new SubscriptionServices();
    }
    return SubscriptionServices.instance;
  }

  getPlanLimit(plan: SubscriptionPlan): number {
    const limits: Record<SubscriptionPlan, number> = {
      free: 500,
     /*  basic: 1000, */
      pro: 20000,
      enterprise: Infinity
    };
    return limits[plan.toLocaleLowerCase() as SubscriptionPlan];
  }


  async upgradePlan(userId: string, newPlan: SubscriptionPlan): Promise<void> {
    await User.findByIdAndUpdate(userId, { subscriptionPlan: newPlan });
  }

  async getCurrentUsage(userId: string, timeWindow: Date = new Date(Date.now() - 24 * 60 * 60 * 1000)): Promise<number> {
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
    return Math.max(0, this.getPlanLimit(user.subscriptionPlan) - await this.getUsageStats(userId).then((usage) => usage.total));
  }

  async createApiKey(userId: string): Promise<string> {
    const key = this.generateApiKey();
    const existingKey = await APIKey.findOne({ userId: new mongoose.Types.ObjectId(userId)});
    console.log(existingKey)

    if (existingKey) return existingKey;

   const apikey = await APIKey.create({
      key:key,
      userId: new mongoose.Types.ObjectId(userId),
      isActive: true,
      forceUpdate: this.generateRandValue(), // 👈 Dummy field to force write (optional)
    });
    return apikey;
  }

  async regenerateApiKey(userId: string, oldKey: string): Promise<string> {
    console.log(userId, oldKey)
    const newKey = this.generateApiKey();
    const apiKey = await APIKey.findOneAndUpdate(
      { userId: new mongoose.Types.ObjectId(userId), key: oldKey },
      {$set: { key: newKey, lastUsed: new Date() } },
      { new: true }
    );
    if (!apiKey) throw new Error('API key not found');
    console.log(apiKey)
    return apiKey ;
  }
  async getApiKey(userId: string): Promise<string> {
    const apiKey = await APIKey.findOne({ userId: new mongoose.Types.ObjectId(userId) });
    if (!apiKey) throw new Error('API key not found');
    return apiKey.key;
  }
  
async activateApikey(userId: string, key: string): Promise<APIKeyType> {
  const updated = await APIKey.findOneAndUpdate(
    { userId: new mongoose.Types.ObjectId(userId), key },
    {
      $set: {
        isActive: true,
        lastUsed: new Date(), // ✅ Date is always new
        forceUpdate: this.generateRandValue(), // 👈 Dummy field to force write (optional)
      },
    },
    { new: true }
  );

  if (!updated) throw new Error("API key not found");
  return updated;
}



  async deactivateApiKey(userId: string, key: string): Promise<APIKeyType> {
     const apikey = await APIKey.findOneAndUpdate(
      { userId: new mongoose.Types.ObjectId(userId),key: key },
      { $set: { isActive: false,  forceUpdate: this.generateRandValue(), // 👈 Dummy field to force write (optional)
 }},{
        new: true, // return the updated document
       readPreference: 'primary' 
      }
    );
    if (!apikey) throw new Error('API key not found');

  // 👇 Optional but safe: re-fetch to guarantee latest
  const freshapikey = await APIKey.findById(apikey._id);
      return freshapikey as APIKeyType;
   
  }

 

  private generateApiKey(): string {
    const bytes = crypto.getRandomValues(new Uint8Array(32));
    return Array.from(bytes)
      .map(b => b.toString(16).padStart(2, '0'))
      .join('');
  }

   private generateRandValue(): string {
    const bytes = crypto.getRandomValues(new Uint8Array(8));
    return Array.from(bytes)
      .map(b => b.toString(16).padStart(2, '0'))
      .join('');
  }

  async getUsageStats(userId: string): Promise<{
    today: number;
    thisMonth: number;
    total: number;
    remainingMonthCredits: number;
  }> {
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
        const userDoc = await User.findById(userId);
        if (!userDoc) throw new Error('User not found');
        const user = userDoc.toObject() as IUser;
        console.log(user.subscriptionPlan)
    console.log('Usage stats:', {
      today: todayCount,
      thisMonth: monthCount,
      total: totalCount,
      remainingMonthCredits:  this.getPlanLimit(user.subscriptionPlan) - monthCount
    });
    
    return {
      today: todayCount,
      thisMonth: monthCount,
      total: totalCount,
      remainingMonthCredits:  this.getPlanLimit(user.subscriptionPlan) - monthCount
    };
  }
}