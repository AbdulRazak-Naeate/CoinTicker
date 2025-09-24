import mongoose from 'mongoose';

export type SubscriptionPlan = 'free' | 'pro' | 'enterprise';

export interface IUser {
    uid: string;
    _id: mongoose.Types.ObjectId;
    email: string;
    userId: string;
    /* password?: string;
    piWallet?: string; */
    scopes: string[];
    username: string;
    subscriptionPlan: SubscriptionPlan;
    planRenewedDate: Date;
    isActive: boolean;
    dailyRequestCount: number;
    lastRequestDate: Date;
    createdAt: Date;
    updatedAt: Date;
}

const userSchema = new mongoose.Schema<IUser>({
    uid: { type: String, required: true, unique: true },
    email: { type: String, unique: true },
   /*  password: { type: String },
    piWallet: { type: String }, */
    scopes: [String],
    username: { type: String, required: true },
    subscriptionPlan: { 
        type: String, 
        enum: ['free', 'pro', 'enterprise'],
        default: 'free',
      
    },
    planRenewedDate: { type: Date, default: Date.now },
    isActive: { type: Boolean, default: true },
    dailyRequestCount: { type: Number, default: 0 },
    lastRequestDate: { type: Date },
}, {
    timestamps: true
});

// Email validation
/* userSchema.path('email').validate(async function(email: string) {
  const emailCount = await mongoose.models.User.countDocuments({ email });
  return !emailCount;
}, 'Email already exists'); */

const user = mongoose.models.User || mongoose.model<IUser>('User', userSchema);
export const User =  user;