
import mongoose from 'mongoose';

import { IUser, SubscriptionPlan, User } from '@/models/User';
import { APIKey, IAPIKey } from '@/models/APIKey';
import { Usage } from '@/models/Usage';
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
  
  async resetsubscriptionUsage(): Promise<void> {
      await User.find().then(userDoc => {
      if (!userDoc) throw new Error('User not found');
      for(const user of userDoc){
       if (user.subscriptionPlan === 'free' && new Date(user.createdAt).getDate() === new Date().getDate()) {
        Usage.deleteMany({
         userId: new mongoose.Types.ObjectId(user._id.toString())
       });
     console.log(`✅ Reset usage for user ${user._id}, plan ${user.subscriptionPlan}`);
      }
     }
  });
    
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

  async createApiKey(userId: string): Promise<IAPIKey> {
   const { doc, plainKey } = await APIKey.generateKey(userId);
   console.log("Show user this key once:", plainKey);
   return doc;
  }

  async regenerateApiKey(userId: string): Promise<IAPIKey> {
   const { doc, plainKey } = await APIKey.generateKey(userId);
   console.log("Show user this key once:", plainKey);
   return doc;
  }
  async getApiKey(userId: string): Promise<string> {
    const apiKey = await APIKey.findOne({ userId: new mongoose.Types.ObjectId(userId) });
    if (!apiKey) throw new Error('API key not found');
    return apiKey.key;
  }
  
async activateApikey(userId: string): Promise<IAPIKey> {
 

  const activatedKey = await APIKey.activateApikey(userId);
  console.log("✅ Key reactivated:", activatedKey._id);
  return activatedKey;
}



  async deactivateApiKey(userId: string): Promise<IAPIKey> {

    
  const deactivatedKey = await APIKey.deactivateApikey(userId);
  console.log("✅ Key deactivated:", deactivatedKey._id);
  return deactivatedKey;
     /* const apikey = await APIKey.findOneAndUpdate(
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
      return freshapikey ; */
   
  }

 

  private async generateApiKey(userId: string, key: string): Promise<string> {
       const apiKey = new APIKey({ userId, key,isActive: true
     });
         await apiKey.save();
         console.log("Saved encrypted:", apiKey.key);
        return apiKey.key;

   /*  const bytes = crypto.getRandomValues(new Uint8Array(32));
    
    return Array.from(bytes)
      .map(b => b.toString(16).padStart(2, '0'))
      .join(''); */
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
   /*  console.log('Usage stats:', {
      today: todayCount,
      thisMonth: monthCount,
      total: totalCount,
      remainingMonthCredits:  this.getPlanLimit(user.subscriptionPlan) - monthCount
    }); */
    
    return {
      today: todayCount,
      thisMonth: monthCount,
      total: totalCount,
      remainingMonthCredits:  this.getPlanLimit(user.subscriptionPlan) - monthCount
    };
  }
}