import mongoose, { Model, Schema, Document } from "mongoose";
import crypto from "crypto";
import { encrypt, decrypt } from "../lib/cryptoUtils";
import { generateRandValue } from "@/api/v1/lib/utils/generateRandomValue";

const HMAC_KEY = process.env.ENCRYPTION_API_SECRET_KEY || "change_this_secret";

// Returns a deterministic hex fingerprint for an API key
export function fingerprintApiKey(apiKey: string): string {
  return crypto.createHmac("sha256", HMAC_KEY).update(apiKey).digest("hex");
}

// === 1️⃣ Define document interface ===
export interface IAPIKey extends Document {
  key: string;
  keyFingerprint: {type: string, index: true  };
  userId: mongoose.Types.ObjectId;
  isActive: boolean;
  lastUsed: Date;
  createdAt: Date;
  updatedAt: Date;
  forceUpdate: string;

  regenerateKey(): Promise<IAPIKey>;
  getDecryptedKey(): string | null;
}


// === 2️⃣ Define static methods interface ===
export interface IAPIKeyModel extends Model<IAPIKey> {
  generateKey(userId: string): Promise<{ doc: IAPIKey; plainKey: string }>;
  regenerateKey(userId: string): Promise<IAPIKey>;
  getDecryptedKey(): string | null;
  activateApikey(userId: string): Promise<IAPIKey>;
  deactivateApikey(userId: string): Promise<IAPIKey>;
}

// === 3️⃣ Define schema ===
const apiKeySchema = new Schema<IAPIKey>(
  {
    key: { type: String, required: true, unique: true },
    keyFingerprint: { type: String, index: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    isActive: { type: Boolean, default: true },
    lastUsed: { type: Date, default: Date.now },
    forceUpdate: { type: String, default: () => crypto.randomBytes(8).toString("hex") },
  },
  { timestamps: true }
);

// === STATIC: Generate new key ===
/* apiKeySchema.statics.generateKey = async function (userId: string) {
  const rawKey = crypto.randomBytes(24).toString("hex");
  const encryptedKey = encrypt(rawKey);

  const apiKeyDoc = new this({
    key: encryptedKey,
    keyFingerprint: fingerprintApiKey(rawKey),
    userId,
    isActive: true,
  });

  await apiKeyDoc.save();
  return { doc: apiKeyDoc, plainKey: rawKey };
}; */

// === STATIC: Generate or regenerate a key for a user ===
apiKeySchema.statics.generateKey = async function (userId: string) {
  const rawKey = crypto.randomBytes(24).toString("hex");
  const encryptedKey = encrypt(rawKey);

  // Find existing key for the user
  const existing = await this.findOne({ userId: new mongoose.Types.ObjectId(userId) });

  if (existing) {
    
   const updated = await this.findOneAndUpdate(
      { _id: existing._id },
      { $set: { key: encryptedKey, keyFingerprint: fingerprintApiKey(rawKey), isActive: true, lastUsed: new Date(), forceUpdate: generateRandValue() } },
      { new: true }
    );
    return { doc: updated, plainKey: rawKey };
  } else {
    // Create a new key if none exists
    const apiKeyDoc = new this({
      key: encryptedKey,
      keyFingerprint: fingerprintApiKey(rawKey),
      userId,
      isActive: true,
    });
    await apiKeyDoc.save();

    return { doc: apiKeyDoc, plainKey: rawKey };
  }
};

// === STATIC: Activate existing key ===
apiKeySchema.statics.activateApikey = async function (userId: string) {
  const updated = await this.findOneAndUpdate(
    { userId: new mongoose.Types.ObjectId(userId) },
    {
      $set: {
        isActive: true,
        lastUsed: new Date(),
        forceUpdate: generateRandValue(),
      },
    },
    { new: true }
  );

  if (!updated) throw new Error("API key not found");
  return updated;
};


// === STATIC: Activate existing key ===
apiKeySchema.statics.deactivateApikey = async function (userId: string) {
  const updated = await this.findOneAndUpdate(
    { userId: new mongoose.Types.ObjectId(userId) },
    {
      $set: {
        isActive: false,
        lastUsed: new Date(),
        forceUpdate: generateRandValue(),
      },
    },
    { new: true }
  );

  if (!updated) throw new Error("API key not found");
  return updated;
};
// === INSTANCE: Decrypt ===
apiKeySchema.methods.getDecryptedKey = function () {
  try {
    return decrypt(this.key);
  } catch {
    return null;
  }
};

// === 4️⃣ Export typed model ===
export const APIKey =
  (mongoose.models.APIKey as IAPIKeyModel) ||
  mongoose.model<IAPIKey, IAPIKeyModel>("APIKey", apiKeySchema);

/* import mongoose from "mongoose";
import { encrypt, decrypt } from "@/lib/cryptoUtils";

export interface IAPIKey {
  key: string;
  userId: mongoose.Types.ObjectId;
  isActive: boolean;
  lastUsed: Date;
  createdAt: Date;
  updatedAt: Date;
  forceUpdate: string;
}

const apiKeySchema = new mongoose.Schema<IAPIKey>(
  {
    key: { type: String, required: true, unique: true },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    isActive: { type: Boolean, default: true },
    lastUsed: { type: Date, default: Date.now },
    forceUpdate: { type: String, default: "ewehdd" },
  },
  { timestamps: true }
);

// Encrypt before saving
apiKeySchema.pre("save", function (next) {
  if (this.isModified("key")) {
    this.key = encrypt(this.key);
  }
  next();
});

// Add helper to decrypt key on demand
apiKeySchema.methods.getDecryptedKey = function () {
  return decrypt(this.key);
};

const APIKey = mongoose.models.APIKey || mongoose.model<IAPIKey>("APIKey", apiKeySchema);
export { APIKey }; */

/* import mongoose from 'mongoose';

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
export const APIKey =  apikey */