import { NextRequest, NextResponse } from "next/server";
import axios from "axios";
import connectDB from "../../lib/mongodb";
import { Order } from "@/app/models/Order";
import { platformAPIClient } from "../../services/platformApiClient";


export async function POST(req: NextRequest) {
    await connectDB();
  
    try {
      const { payment } = await req.json();

      if (!payment) {
        return NextResponse.json({ message: 'Payment data is required' }, { status: 400 });
      }
   
      const paymentId = payment.identifier;
      const txid = payment.transaction?.txid;
      const txURL = payment.transaction?._link;
  
      const order = await Order.findOne({ pi_payment_id: paymentId });
  
      if (!order) {
       
        return NextResponse.json({ message: 'Order not found, item reserved' }, { status: 404 });
      }
  
      const horizonResponse = await axios.create({ timeout: 20000 }).get(txURL);
      const paymentIdOnBlock = horizonResponse.data.memo;
  
      if (paymentIdOnBlock !== order.pi_payment_id) {
        return NextResponse.json({ message: "Payment ID doesn't match." }, { status: 400 });
      }
      const completedOrder = await Order.findOneAndUpdate(
        { pi_payment_id: paymentId },
        { $set: { txid: txid, paid: true } },
        { new: true }
      );
  
      if (!completedOrder) {
        return NextResponse.json({ message: 'Order not found' }, { status: 404 });
      }
        console.log("txtid:", txid);
    

    const incompleteResponse =  await platformAPIClient.post(`https://api.minepi.com/v2/payments/${paymentId}/complete`, { txid });

      console.log("Incomplete response:", incompleteResponse.data);
         if (incompleteResponse.status !== 200) {
        return NextResponse.json({ message: incompleteResponse.statusText }, { status: 500 });
      }
      return NextResponse.json({ message: 'Payment completed and order updated', status: 200 });
    } catch (err) {
      console.error(err);
      return NextResponse.json({ message: 'Error processing payment', error: String(err) }, { status: 500 });
    }
  }
  