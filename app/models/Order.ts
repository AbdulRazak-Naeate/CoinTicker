import mongoose from "mongoose";

export interface IOrder {
    user: mongoose.Types.ObjectId;
    username: string;
    plan:string;
    amount: number;
    quantity: number;
    status: string;
    pi_payment_id: string;
    txid: string;
    createdAt: Date;
    updatedAt: Date;
}

const orderSchema = new mongoose.Schema<IOrder>({
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    username: { type: String, required: true },
    plan: { type:String, ref: 'Product', required: true },
    amount: { type: Number, required: true },
    quantity: { type: Number, required: true },
    status: { type: String, required: true },
    pi_payment_id: { type: String, required: true },
    txid: { type: String, required: true }
}, {
    timestamps: true
});

const order = mongoose.models.Order || mongoose.model<IOrder>('Order', orderSchema);
export const Order = order
