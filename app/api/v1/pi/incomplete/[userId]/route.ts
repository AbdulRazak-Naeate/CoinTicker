import {  NextRequest, NextResponse } from "next/server";
import PiNetwork from "pi-backend";
import connectDB from "../../../lib/mongodb";
import { Order } from "@/models/Order";



export async function GET(request: NextRequest, { params }: { params: Promise<{ userId: string }> }) {


    const { userId } = await params;
    console.log("userId", userId)
  if (!userId) {
    
    return new NextResponse(JSON.stringify({ error: "Missing userId" }), { status: 400, headers: { 'Content-Type': 'application/json' } });
  }
    await connectDB();
    const apiKey = process.env.PI_API_KEY ||''
    const walletPrivateSeed = process.env.WALLET_PRIVATE_SEED ||''
    if (!apiKey || !walletPrivateSeed) {
        return new NextResponse(JSON.stringify({ error: "Missing Pi API key or wallet private seed" }), { status: 500, headers: { 'Content-Type': 'application/json' } });
    }
    
   const pi = new PiNetwork(apiKey, walletPrivateSeed);


    try {
        const inCompletePayment = await pi.getIncompleteServerPayments()

        console.log(inCompletePayment)
        const inCompletePayments = inCompletePayment || []

if (inCompletePayments.length >0){
    for (let i=0;i<inCompletePayments.length;i++){
      const transaction =inCompletePayments[i].transaction
     
     const paymentId=inCompletePayments[i].identifier
        console.log(paymentId)
        /*  await Payment.deleteOne({uid:uid,payment_id:paymentId})  */
  if (transaction===null){
    await pi.cancelPayment(paymentId)
  }else{
     const txid= transaction.txid 

       //store the txid along with the paymentId you stored earlier for your reference.
     await Order.updateOne({user:userId,payment_id:paymentId}, { $set:{  txid:txid},}) 

     //completed payment in blockchain
     const completedPayment = await pi.completePayment
     (paymentId, txid);

   //const storebalance = await updateBalance(-amount,storeid)
   return new NextResponse(JSON.stringify({ status: 200, completedPayment: completedPayment, account: null }), { status: 200, headers: { 'Content-Type': 'application/json' } }); 
  }
    }
}else{
    return new NextResponse(JSON.stringify({ message: "No incomplete payments found" }), { status: 200, headers: { 'Content-Type': 'application/json' } });
}
  }catch(err){
    console.log(err)
    return new NextResponse(JSON.stringify({ error: err }), { status: 500, headers: { 'Content-Type': 'application/json' } });
  }
}