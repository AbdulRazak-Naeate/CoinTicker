import mongoose from "mongoose";

export interface IPayment {
    uid: mongoose.Types.ObjectId;
    username: string;
    plan: string;
    quantity: number;
    status: string;
    pi_payment_id: string;
    txid: string;
    createdAt: Date;
    updatedAt: Date;
}

const paymentSchema = new mongoose.Schema<IPayment>({
    uid: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    username: { type: String, required: true },
    plan: { type: String, required: true },
    quantity: { type: Number, required: true },
    status: { type: String, required: true },
    pi_payment_id: { type: String, required: true },
    txid: { type: String, required: true }
}, {
    timestamps: true
});

const payment = mongoose.models.Payment || mongoose.model<IPayment>('Payment', paymentSchema);
export const Payment = payment