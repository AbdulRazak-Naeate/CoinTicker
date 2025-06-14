import { NextResponse,NextRequest } from "next/server";
import PiNetwork from "pi-backend";
import connectDB from "../../lib/mongodb";
import { Payment } from "@/app/models/Payment";
import { Order } from "@/app/models/Order";
export async function POST(req: NextRequest) {
    await connectDB();
  
    try {
      const { uid, productid, ordernumber, amount, memo } = await req.json();
      const apiKey = process.env.PI_API_KEY
      const walletPrivateSeed = process.env.WALLET_PRIVATE_SEED
      if (!apiKey || !walletPrivateSeed) {
        throw new Error("Environment variables PI_API_KEY and WALLET_PRIVATE_SEED must be defined");
      }
      const pi = new PiNetwork(apiKey, walletPrivateSeed);
  
      // Check for duplicate payment
      const existingPayment = await Payment.findOne({
        uid,
        productId: productid,
        amount,
        memo,
        orderNumber: ordernumber,
      });
  
      if (existingPayment) {
        return NextResponse.json({ status: 401, completedPayment: null });
      }
  
      const paymentData = {
        amount,
        memo,
        metadata: { productid, ordernumber },
        uid,
      };
  
      // Step 1: Create payment
      const paymentId = await pi.createPayment(paymentData);
  
      // Step 2: Save payment to DB
      const newPayment = new Payment({
        uid,
        productId: productid,
        amount,
        memo,
        orderNumber: ordernumber,
        payment_id: paymentId,
        txid: 'NULL',
      });
  
      await newPayment.save();
  
      // Step 3: Submit payment to blockchain
      const txid = await pi.submitPayment(paymentId);
  
      await Payment.updateOne(
        { uid:uid, payment_id: paymentId },
        { $set: { txid } }
      );
  
      // Step 4: Complete payment on blockchain
      const completedPayment = await pi.completePayment(paymentId, txid);
  
      // Step 5: Cancel old unpaid order, if any
      await Order.updateOne(
        { uid, productId: productid, orderNumber: ordernumber },
        {
          $set: {
            paid: false,
            cancelled: true,
            'status.title': 'Cancelled',
          },
        }
      );
  
      return NextResponse.json({ status: 200, completedPayment });
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } catch (err: any) {
      console.error(err?.response?.data || err);
  
      const errorMessage = err?.response?.data?.error_message ?? 'Unexpected error';
      const errorCode = err?.response?.data?.error === 'missing_scope' ? 201 : 203;
  
      return NextResponse.json({
        status: errorCode,
        completedPayment: null,
        message: errorMessage,
      });
    }
  }